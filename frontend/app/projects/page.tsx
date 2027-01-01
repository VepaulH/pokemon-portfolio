"use client";

import { CSSProperties, KeyboardEvent, useEffect, useRef, useState } from "react";
import { PageFrame } from "../_components/PageFrame";
import { DialogBox } from "../_components/DialogBox";
import { PokeballIcon } from "../_components/MenuIcons";
import { EntryDetail } from "../_components/EntryDetail";
import { record, useProgress } from "../_components/progress";
import { projects, spriteUrl } from "../_data/projects";

const ACCENT = "var(--pkmn-proj)";
const ACCENT_DARK = "var(--pkmn-proj-dark)";

/**
 * PROJECTS — themed as a working POKéDEX. Pick an entry on the left and the
 * screen on the right scans it in; every entry you open is marked CAUGHT.
 * Edit the entries in app/_data/projects.ts.
 */

export default function ProjectsPage() {
  const [selected, setSelected] = useState(0);
  const [scanKey, setScanKey] = useState(0);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const screenRef = useRef<HTMLDivElement>(null);
  const p = projects[selected];
  const caught = new Set(useProgress().caught);

  // Deep links from other pages, e.g. /projects#gatesmith
  useEffect(() => {
    const i = projects.findIndex((proj) => proj.id === window.location.hash.slice(1));
    if (i <= 0) return;
    const t = window.setTimeout(() => {
      setSelected(i);
      setScanKey((k) => k + 1);
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  // Opening an entry catches it.
  useEffect(() => {
    record("caught", projects[selected].id);
  }, [selected]);

  const select = (i: number, focus = false) => {
    const next = (i + projects.length) % projects.length;
    if (next === selected) return;
    setSelected(next);
    setScanKey((k) => k + 1);
    if (focus) itemRefs.current[next]?.focus();
  };

  const onListKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") select(selected + 1, true);
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") select(selected - 1, true);
    else return;
    e.preventDefault();
  };

  const onPick = (i: number) => {
    select(i);
    // On narrow screens the detail sits below the list — bring it into view.
    if (window.matchMedia("(max-width: 767px)").matches) {
      screenRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <PageFrame
      title="PROJECTS"
      subtitle="POKéDEX OF THINGS I'VE BUILT"
      accent={ACCENT}
      accentDark={ACCENT_DARK}
      titleIcon={<PokeballIcon className="w-6 h-6" />}
    >
      <DialogBox typewriter startDelay={500} speed={22}>
        {projects.length} entries registered. Pick one to scan it!
      </DialogBox>

      <div className="pkmn-dex">
        {/* Device top — lens + status LEDs */}
        <div className="flex items-center gap-3 mb-3">
          <span key={`lens-${scanKey}`} className={`pkmn-dex-lens ${scanKey ? "is-scanning" : ""}`} />
          <span className="pkmn-dex-led" style={{ background: "#ff6b6b" }} />
          <span className="pkmn-dex-led" style={{ background: "#ffd93d" }} />
          <span className="pkmn-dex-led" style={{ background: "#6bd96b" }} />
          <span className="ml-auto text-[9px] sm:text-[10px] tracking-widest text-white/90 flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <MiniBall className="w-3 h-3" />
              {projects.filter((proj) => caught.has(proj.id)).length}/{projects.length}
            </span>
            <span>
              ENTRY {selected + 1}/{projects.length}
            </span>
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-[250px_1fr]">
          {/* Entry list */}
          <div
            role="listbox"
            aria-label="Projects"
            className="pkmn-box p-2 pl-5 flex md:flex-col gap-1 overflow-x-auto md:overflow-visible self-start"
            onKeyDown={onListKey}
          >
            {projects.map((proj, i) => (
              <button
                key={proj.no}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                role="option"
                aria-selected={i === selected}
                tabIndex={i === selected ? 0 : -1}
                onClick={() => onPick(i)}
                className="pkmn-dex-item pkmn-hop-on-hover shrink-0 md:shrink"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={spriteUrl(proj.sprite)} alt="" className="pixelated w-10 h-10 -my-1 shrink-0" />
                <span className="flex flex-col gap-1 min-w-0">
                  <span className="text-[8px] text-pkmn-text-muted flex items-center gap-1">
                    {caught.has(proj.id) && <MiniBall className="w-2.5 h-2.5" label="Caught" />}
                    {proj.no}
                  </span>
                  <span className="text-[10px] tracking-wider whitespace-nowrap">{proj.name}</span>
                </span>
              </button>
            ))}
          </div>

          {/* Detail screen */}
          <div ref={screenRef} className="pkmn-box pkmn-dex-screen scroll-mt-4">
            {scanKey > 0 && <div key={`sweep-${scanKey}`} className="pkmn-dex-screen-sweep" />}
            <div
              key={`entry-${selected}`}
              className="px-5 py-5 flex flex-col gap-4 pkmn-stagger"
              style={{ "--stagger-base": "60ms" } as CSSProperties}
            >
              <header className="flex items-start gap-4">
                <div
                  className="shrink-0 w-20 h-20 rounded-lg border-2 border-pkmn-box-border flex items-center justify-center"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 60%, #ffffff 0%, #e6f4ff 55%, #b9dcf5 100%)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={spriteUrl(p.sprite)} alt="" className="pixelated w-20 h-20 pkmn-bob" />
                </div>
                <div className="min-w-0 flex flex-col gap-2">
                  <h2 className="text-[13px] sm:text-[16px] tracking-wider leading-snug">
                    <span className="text-pkmn-text-muted mr-2">{p.no}</span>
                    {p.name}
                  </h2>
                  <p className="pkmn-prose italic text-pkmn-text-muted !leading-snug">{p.hook}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.meta.map((m) => (
                      <span
                        key={m}
                        className="pkmn-tag"
                        style={{ "--tag-bg": ACCENT, "--tag-fg": "white" } as CSSProperties}
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </header>

              <EntryDetail entry={p} accent={ACCENT} accentDark={ACCENT_DARK} />

              <div className="flex justify-between gap-2 pt-1">
                <button
                  className="pkmn-btn text-[9px] tracking-wider"
                  onClick={() => select(selected - 1)}
                >
                  ◀ PREV
                </button>
                <button
                  className="pkmn-btn text-[9px] tracking-wider"
                  onClick={() => select(selected + 1)}
                >
                  NEXT ▶
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageFrame>
  );
}

/** Tiny Poké Ball mark for caught entries. */
function MiniBall({ className = "", label }: { className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={`shrink-0 ${className}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <circle cx="6" cy="6" r="5.2" fill="white" stroke="#202020" strokeWidth="1.2" />
      <path d="M0.8 6 a5.2 5.2 0 0 1 10.4 0 Z" fill="#e23b3b" stroke="#202020" strokeWidth="1.2" />
      <circle cx="6" cy="6" r="1.6" fill="white" stroke="#202020" strokeWidth="1.2" />
    </svg>
  );
}
