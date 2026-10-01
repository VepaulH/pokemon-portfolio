"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import { TransitionLink } from "./Transition";

export type MenuOption = {
  label: string;
  href: string;
  /** Background color (use a CSS var or hex). */
  bg: string;
  /** Darker shade for the bottom inset shadow. */
  dark: string;
  /** Foreground text color. */
  fg: string;
  /** Icon component, e.g. <BadgeIcon />. */
  icon: ReactNode;
  /** Span both columns. */
  wide?: boolean;
};

type Props = {
  options: MenuOption[];
  /** Delay before the buttons pop in (ms). */
  enterDelay?: number;
};

/**
 * Grid of chunky colored buttons — each option has its own color and icon,
 * mirroring the Gen 3 battle menu (FIGHT red, BAG yellow, POKéMON green, RUN blue).
 * Arrow keys move between options like the in-game cursor; Enter picks one.
 */
export function MenuBox({ options, enterDelay = 250 }: Props) {
  const refs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [chosen, setChosen] = useState<string | null>(null);

  // Listen on the window (not just the grid) so the arrows work straight away,
  // even when nothing is focused yet — like the in-game cursor. Enter then
  // activates the focused link natively.
  useEffect(() => {
    const steps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -2, ArrowDown: 2 };
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      const step = steps[e.key];
      if (step === undefined || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (document.querySelector('[role="dialog"]')) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;

      const current = refs.current.findIndex((el) => el === document.activeElement);
      const next =
        current < 0 ? 0 : Math.max(0, Math.min(options.length - 1, current + step));
      refs.current[next]?.focus();
      e.preventDefault();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [options.length]);

  return (
    <div className="pkmn-box px-3 py-3 w-full">
      <div className="grid grid-cols-2 gap-2.5">
        {options.map((opt, i) => (
          <TransitionLink
            key={opt.href}
            ref={(el) => {
              refs.current[i] = el;
            }}
            href={opt.href}
            accent={opt.bg}
            onClick={() => setChosen(opt.href)}
            className={`pkmn-btn pkmn-pop text-[8px] min-[400px]:text-[9px] sm:text-[10px] tracking-wider ${
              opt.wide ? "col-span-2" : ""
            } ${chosen === opt.href ? "is-chosen" : ""}`}
            style={
              {
                "--btn-bg": opt.bg,
                "--btn-fg": opt.fg,
                "--btn-dark": opt.dark,
                "--delay": `${enterDelay + i * 70}ms`,
              } as CSSProperties
            }
          >
            <span className="pkmn-btn-cursor" aria-hidden>
              ▶
            </span>
            <span className="pkmn-btn-icon" style={{ color: opt.dark }}>
              {opt.icon}
            </span>
            <span className="whitespace-nowrap leading-none">{opt.label}</span>
          </TransitionLink>
        ))}
      </div>
    </div>
  );
}
