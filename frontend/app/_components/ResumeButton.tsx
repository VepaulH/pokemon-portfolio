"use client";

import { CSSProperties, KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { DialogBox } from "./DialogBox";
import { ScrollIcon } from "./MenuIcons";
import { trainerName } from "./pokemonData";
import { RESUME_UPDATED, RESUME_URL } from "./resume";

/**
 * The resume as a Pokémon "key item". The button opens an item-get dialog
 * ("You obtained VEPAUL's RESUME!") with VIEW / SAVE actions.
 * The PDF path + "updated" date live in ./resume.ts.
 */

const BG = "#a55dd8";
const DARK = "#6b3a99";
const CLOSE_MS = 220;
const SPARKS: CSSProperties[] = [
  { top: 6, left: 18 },
  { top: 14, right: 14 },
  { bottom: 10, left: 10 },
  { bottom: 4, right: 22 },
];

type Props = {
  /** "console" — chunky button under the home console; "header" — compact, sits next to BACK. */
  variant?: "console" | "header";
  className?: string;
  style?: CSSProperties;
};

export function ResumeButton({ variant = "console", className = "", style }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label="Resume"
        className={`pkmn-btn tracking-wider ${
          variant === "header" ? "text-[11px] sm:text-[12px]" : "text-[9px] sm:text-[10px]"
        } ${className}`}
        style={
          {
            "--btn-bg": BG,
            "--btn-dark": DARK,
            "--btn-fg": "#ffffff",
            ...style,
          } as CSSProperties
        }
      >
        <span className="pkmn-btn-icon" style={{ color: DARK }}>
          <ScrollIcon className="w-4 h-4" />
        </span>
        <span className={variant === "header" ? "hidden sm:inline" : ""}>RESUME</span>
      </button>
      {/* Portaled to <body>: the button lives inside animated (transformed)
          containers, which would otherwise trap a position:fixed overlay. */}
      {open && createPortal(<ResumeModal onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}

/** The item-get dialog on its own — the START menu opens it too. Portal it to <body>. */
export function ResumeModal({ onClose }: { onClose: () => void }) {
  const [closing, setClosing] = useState(false);
  const actions = useRef<(HTMLElement | null)[]>([]);

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(onClose, CLOSE_MS);
  }, [onClose]);

  // Focus VIEW on open (autoFocus doesn't apply to <a>), and hand focus back
  // to whatever opened the dialog when it closes.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    actions.current[0]?.focus();
    return () => opener?.focus();
  }, []);

  useEffect(() => {
    const handler = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [close]);

  // ←/→ move between VIEW / DOWNLOAD / CLOSE, like a Yes/No box.
  const onActionKey = (e: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
    if (step === undefined) return;
    const i = actions.current.findIndex((el) => el === document.activeElement);
    const n = actions.current.length;
    actions.current[(Math.max(0, i) + step + n) % n]?.focus();
    e.preventDefault();
  };

  const btnStyle = (bg: string, dark: string, fg = "#ffffff") =>
    ({ "--btn-bg": bg, "--btn-dark": dark, "--btn-fg": fg }) as CSSProperties;

  return (
    <div
      className={`pkmn-modal-backdrop fixed inset-0 z-50 flex items-center justify-center px-4 ${
        closing ? "is-closing" : ""
      }`}
      style={{ background: "rgba(10,10,20,0.75)", backdropFilter: "blur(3px)" }}
      onClick={close}
      role="dialog"
      aria-modal
      aria-label="Resume"
    >
      <div
        className="pkmn-modal-card pkmn-box w-full max-w-md px-5 py-5 flex flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* The item, held up with a glow — like the item-get screen */}
        <div className="pkmn-item-stage">
          <span className="pkmn-item-rays" aria-hidden />
          <span
            className="pkmn-item pkmn-pop"
            style={{ background: BG, color: "white", "--delay": "250ms" } as CSSProperties}
          >
            <ScrollIcon className="w-10 h-10" />
          </span>
          {SPARKS.map((pos, i) => (
            <span key={`spark-${i}`} className="pkmn-item-spark" style={{ ...pos, "--i": i } as CSSProperties} aria-hidden>
              ✦
            </span>
          ))}
        </div>

        <DialogBox typewriter startDelay={550} speed={28} className="w-full">
          You obtained <span style={{ color: DARK }}>{trainerName}</span>&apos;s RESUME!
        </DialogBox>

        <p className="text-[8px] sm:text-[9px] tracking-widest text-pkmn-text-muted text-center">
          KEY ITEM · PDF · UPDATED {RESUME_UPDATED}
        </p>

        <div className="grid grid-cols-3 gap-2 w-full" onKeyDown={onActionKey}>
          <a
            ref={(el) => {
              actions.current[0] = el;
            }}
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pkmn-btn justify-center text-[9px] sm:text-[10px] tracking-wider"
            style={btnStyle(BG, DARK)}
          >
            ▶ VIEW
          </a>
          <a
            ref={(el) => {
              actions.current[1] = el;
            }}
            href={RESUME_URL}
            download="Vepaul_Hariprashad_Resume.pdf"
            className="pkmn-btn justify-center text-[9px] sm:text-[10px] tracking-wider"
            style={btnStyle("var(--pkmn-skills)", "var(--pkmn-skills-dark)", "#0e2a0e")}
          >
            <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 shrink-0" aria-hidden>
              <path d="M6 1 V8 M2.5 5 L6 8.5 L9.5 5 M1.5 11 H10.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            SAVE
          </a>
          <button
            ref={(el) => {
              actions.current[2] = el;
            }}
            type="button"
            onClick={close}
            className="pkmn-btn justify-center text-[9px] sm:text-[10px] tracking-wider"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
