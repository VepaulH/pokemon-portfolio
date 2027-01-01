"use client";

import { usePathname } from "next/navigation";
import { CSSProperties, KeyboardEvent, ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { experiences } from "../_data/experience";
import { projects } from "../_data/projects";
import { BadgeIcon, LightningIcon, PokeballIcon, ScrollIcon, TrainerCardIcon } from "./MenuIcons";
import { useProgress } from "./progress";
import { ResumeModal } from "./ResumeButton";
import { TransitionLink } from "./Transition";

/**
 * Global START menu — the in-game pause menu, reachable from every page.
 * Press Esc (or the START button, bottom-right) to open it; ↑/↓ move the
 * cursor, Enter picks, Esc closes. It also shows save-file progress.
 */

type Item = {
  label: string;
  icon: ReactNode;
  color: string;
  href?: string;
  action?: "resume" | "close";
};

const ITEMS: Item[] = [
  { label: "HOME", href: "/", color: "#2aa6c4", icon: <HomeIcon className="w-4 h-4" /> },
  { label: "EXPERIENCE", href: "/experience", color: "var(--pkmn-exp)", icon: <BadgeIcon className="w-4 h-4" /> },
  { label: "PROJECTS", href: "/projects", color: "var(--pkmn-proj)", icon: <PokeballIcon className="w-4 h-4" /> },
  { label: "SKILLS", href: "/skills", color: "var(--pkmn-skills)", icon: <LightningIcon className="w-4 h-4" /> },
  { label: "ABOUT ME", href: "/about", color: "var(--pkmn-about)", icon: <TrainerCardIcon className="w-4 h-4" /> },
  { label: "RESUME", action: "resume", color: "#a55dd8", icon: <ScrollIcon className="w-4 h-4" /> },
  { label: "EXIT", action: "close", color: "#585858", icon: <span className="text-[10px] leading-none">✕</span> },
];

const CLOSE_MS = 160;

export function StartMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, CLOSE_MS);
  }, []);

  // Esc toggles the menu — unless another dialog (card, resume) owns Esc.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape" || e.altKey || e.ctrlKey || e.metaKey) return;
      if (open) {
        close();
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;
      if ((e.target as HTMLElement | null)?.closest("input, textarea, select, [contenteditable]")) return;
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <>
      <button
        type="button"
        className="pkmn-start-btn"
        onClick={() => (open ? close() : setOpen(true))}
        aria-haspopup="dialog"
        aria-expanded={open}
        title="Menu (Esc)"
      >
        START
        <span className="hidden sm:inline opacity-55">ESC</span>
      </button>

      {open && (
        <MenuPanel
          pathname={pathname}
          closing={closing}
          onClose={close}
          onResume={() => {
            setOpen(false);
            setResumeOpen(true);
          }}
        />
      )}
      {resumeOpen && createPortal(<ResumeModal onClose={() => setResumeOpen(false)} />, document.body)}
    </>
  );
}

function MenuPanel({
  pathname,
  closing,
  onClose,
  onResume,
}: {
  pathname: string;
  closing: boolean;
  onClose: () => void;
  onResume: () => void;
}) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const progress = useProgress();
  const badges = experiences.filter((e) => progress.badges.includes(e.id)).length;
  const caught = projects.filter((p) => progress.caught.includes(p.id)).length;

  // Cursor starts on the current section (or the top), and focus goes back
  // to whatever had it when the menu closes.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const here = ITEMS.findIndex((it) => it.href && isHere(pathname, it.href));
    refs.current[Math.max(0, here)]?.focus();
    return () => opener?.focus?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    const i = refs.current.findIndex((el) => el === document.activeElement);
    const n = ITEMS.length;
    refs.current[(Math.max(0, i) + step + n) % n]?.focus();
  };

  return (
    <div className={`pkmn-start-backdrop ${closing ? "is-closing" : ""}`} onClick={onClose}>
      <nav
        role="dialog"
        aria-modal
        aria-label="Menu"
        className="pkmn-start-panel pkmn-box"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKey}
      >
        <ul className="flex flex-col gap-1">
          {ITEMS.map((it, i) => {
            const here = !!it.href && isHere(pathname, it.href);
            const content = (
              <>
                <span className="pkmn-start-cursor" aria-hidden>
                  ▶
                </span>
                <span
                  className="pkmn-start-icon"
                  style={{ "--icon-bg": it.color } as CSSProperties}
                  aria-hidden
                >
                  {it.icon}
                </span>
                <span className="flex-1">{it.label}</span>
                {here && <span className="pkmn-start-here">HERE</span>}
              </>
            );
            return (
              <li key={it.label}>
                {it.href ? (
                  <TransitionLink
                    ref={(el) => {
                      refs.current[i] = el;
                    }}
                    href={it.href}
                    accent={it.color}
                    onClick={onClose}
                    aria-current={here ? "page" : undefined}
                    className="pkmn-start-item"
                  >
                    {content}
                  </TransitionLink>
                ) : (
                  <button
                    ref={(el) => {
                      refs.current[i] = el;
                    }}
                    type="button"
                    onClick={it.action === "resume" ? onResume : onClose}
                    className="pkmn-start-item"
                  >
                    {content}
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        <dl className="pkmn-start-progress">
          <div>
            <dt>BADGES</dt>
            <dd>
              {badges}/{experiences.length}
            </dd>
          </div>
          <div>
            <dt>CAUGHT</dt>
            <dd>
              {caught}/{projects.length}
            </dd>
          </div>
        </dl>
      </nav>
    </div>
  );
}

const isHere = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

function HomeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M3 11 L12 3.5 L21 11" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.5 10 V20 H18.5 V10" fill="currentColor" opacity="0.9" />
      <rect x="10" y="13.5" width="4" height="6.5" fill="white" />
    </svg>
  );
}
