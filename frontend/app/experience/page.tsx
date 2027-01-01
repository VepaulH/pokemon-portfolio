"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import { PageFrame } from "../_components/PageFrame";
import { BadgeIcon } from "../_components/MenuIcons";
import { OrgLogo } from "../_components/OrgLogo";
import { EntryDetail } from "../_components/EntryDetail";
import { record, useProgress } from "../_components/progress";
import { experiences, type Experience } from "../_data/experience";

const ACCENT = "var(--pkmn-exp)";
const ACCENT_DARK = "var(--pkmn-exp-dark)";

/**
 * EXPERIENCE — a town-map ROUTE with one stop per role, oldest → newest.
 * Pick a stop and Lucario walks there along the road; each stop you visit
 * earns its gym badge (saved in localStorage). LIST switches back to the
 * classic expandable timeline. Edit the roles in app/_data/experience.ts.
 */

/** Chronological, left → right. */
const stops = [...experiences].reverse();

// Map geometry in a 1000 × 300 box; the road zig-zags between two rows.
const MAP_W = 1000;
const MAP_H = 300;
const nodes = stops.map((_, i) => ({
  x: 100 + (i * (MAP_W - 200)) / Math.max(1, stops.length - 1),
  y: i % 2 === 0 ? 215 : 125,
}));
// Town-map roads run along the grid: across, up/down, across.
// waypoints[3 * i] is stop i; the two in between are the road's corners.
const waypoints = nodes.flatMap((n, i) => {
  const next = nodes[i + 1];
  if (!next) return [n];
  const midX = (n.x + next.x) / 2;
  return [n, { x: midX, y: n.y }, { x: midX, y: next.y }];
});
const roadPoints = waypoints.map((p) => `${p.x},${p.y}`).join(" ");
const pct = (p: { x: number; y: number }) => ({ left: `${(p.x / MAP_W) * 100}%`, top: `${(p.y / MAP_H) * 100}%` });

const WALK_MS_PER_UNIT = 1.5;

const WALKER_SPRITE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/448.gif";

// Decorative trees, placed clear of the road (percent coordinates).
const TREES = [
  [4, 12], [10, 22], [16, 9], [36, 12], [42, 21], [48, 8], [70, 12], [76, 22], [82, 9],
  [14, 90], [22, 85], [30, 93], [54, 90], [61, 85], [66, 93],
];

const shortDate = (range: string) => {
  const [month, year] = range.split(" — ")[0].split(" ");
  return year ? `${month} '${year.slice(-2)}` : month;
};

export default function ExperiencePage() {
  const [view, setView] = useState<"route" | "list">("route");
  const [selected, setSelected] = useState(stops.length - 1);
  const [open, setOpen] = useState<Set<string>>(() => new Set([experiences[0].id]));
  const progress = useProgress();

  // Deep links from other pages, e.g. /experience#metil
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const i = stops.findIndex((s) => s.id === id);
    if (i < 0) return;
    const t = window.setTimeout(() => {
      setSelected(i);
      setOpen((prev) => new Set(prev).add(id));
    }, 350);
    return () => window.clearTimeout(t);
  }, []);

  // Visiting a stop earns its badge.
  const selectedId = stops[selected].id;
  useEffect(() => {
    if (view === "route") record("badges", selectedId);
  }, [view, selectedId]);

  const go = (i: number) => setSelected(Math.max(0, Math.min(stops.length - 1, i)));

  // ←/→ walk the route from anywhere on the page.
  useEffect(() => {
    if (view !== "route") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (document.querySelector('[role="dialog"]')) return;
      if ((e.target as HTMLElement | null)?.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === "ArrowRight") setSelected((s) => Math.min(stops.length - 1, s + 1));
      else if (e.key === "ArrowLeft") setSelected((s) => Math.max(0, s - 1));
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view]);

  const earned = new Set(progress.badges);
  const allOpen = open.size === experiences.length;

  return (
    <PageFrame
      title="EXPERIENCE"
      subtitle="GYM BADGES EARNED ALONG THE WAY"
      accent={ACCENT}
      accentDark={ACCENT_DARK}
      titleIcon={<BadgeIcon className="w-6 h-6" />}
    >
      {/* Badge case + view switch */}
      <div className="pkmn-box px-4 py-3 flex flex-wrap items-center gap-3">
        <span className="text-[10px] tracking-widest">
          BADGES{" "}
          <span className="text-pkmn-text-muted">
            {stops.filter((s) => earned.has(s.id)).length}/{stops.length}
          </span>
        </span>
        <div className="flex flex-wrap gap-2">
          {stops.map((exp, i) => {
            const has = earned.has(exp.id);
            return (
              <button
                key={`${exp.id}-${has}`}
                onClick={() => {
                  if (view === "route") go(i);
                  else {
                    setOpen((prev) => new Set(prev).add(exp.id));
                    document.getElementById(exp.id)?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }
                }}
                title={`${exp.role} — ${exp.org}`}
                aria-label={`${exp.role} — ${exp.org}${has ? " (badge earned)" : ""}`}
                className={`pkmn-case-slot ${has ? "is-earned pkmn-pop" : ""}`}
                style={{ "--accent": exp.badgeColor, "--delay": `${i * 60}ms` } as CSSProperties}
              >
                <BadgeIcon className="w-4 h-4" />
              </button>
            );
          })}
        </div>
        <div className="ml-auto flex items-center gap-2">
          {view === "list" && (
            <button
              className="pkmn-btn text-[9px] tracking-wider"
              onClick={() => setOpen(allOpen ? new Set() : new Set(experiences.map((e) => e.id)))}
            >
              {allOpen ? "COLLAPSE ALL" : "EXPAND ALL"}
            </button>
          )}
          <div className="pkmn-segment" role="group" aria-label="View">
            <button aria-pressed={view === "route"} onClick={() => setView("route")}>
              ROUTE
            </button>
            <button aria-pressed={view === "list"} onClick={() => setView("list")}>
              LIST
            </button>
          </div>
        </div>
      </div>

      {view === "route" ? (
        <RouteView selected={selected} onSelect={go} earned={earned} />
      ) : (
        <ListView open={open} setOpen={setOpen} />
      )}
    </PageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Route view                                                                 */
/* -------------------------------------------------------------------------- */

function RouteView({
  selected,
  onSelect,
  earned,
}: {
  selected: number;
  onSelect: (i: number) => void;
  earned: Set<string>;
}) {
  const exp = stops[selected];

  return (
    <div className="flex flex-col gap-4">
      <div className="pkmn-device" style={{ "--device-top": "#f6c21a", "--device-bot": "#d99a00" } as CSSProperties}>
        <div className="flex items-center gap-3 mb-2.5 px-1 text-[9px] sm:text-[10px] tracking-widest text-[#3a2200]">
          <span className="truncate">
            {exp.org.split(" — ")[0]} · {exp.location}
          </span>
          <span className="ml-auto shrink-0">
            STOP {selected + 1}/{stops.length}
          </span>
        </div>

        <div className="pkmn-map" role="group" aria-label="Experience route">
          {TREES.map(([x, y], i) => (
            <span key={i} className="pkmn-tree" style={{ left: `${x}%`, top: `${y}%` }} aria-hidden />
          ))}
          <span className="pkmn-pond" aria-hidden />

          <svg
            viewBox={`0 0 ${MAP_W} ${MAP_H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
            aria-hidden
          >
            <polyline points={roadPoints} className="pkmn-road-edge" vectorEffect="non-scaling-stroke" />
            <polyline points={roadPoints} className="pkmn-road" vectorEffect="non-scaling-stroke" />
            <polyline points={roadPoints} className="pkmn-road-dash" vectorEffect="non-scaling-stroke" />
          </svg>

          {stops.map((s, i) => (
            <button
              key={s.id}
              onClick={() => onSelect(i)}
              className={`pkmn-stop ${i === selected ? "is-here" : ""} ${earned.has(s.id) ? "is-earned" : ""}`}
              style={{ ...pct(nodes[i]), "--accent": s.badgeColor } as CSSProperties}
              aria-label={`${s.role} — ${s.org}`}
              aria-current={i === selected ? "location" : undefined}
              title={`${s.role} — ${s.org}`}
            >
              <span className="pkmn-stop-badge">
                <BadgeIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <span className="pkmn-stop-label">{shortDate(s.dateRange)}</span>
            </button>
          ))}

          <Walker target={selected * 3} />
        </div>

        <p className="mt-2 px-1 text-[8px] tracking-widest text-[#3a2200]/80 text-right">
          ◀ ▶ TO WALK THE ROUTE
        </p>
      </div>

      {/* The selected stop, always expanded */}
      <article
        key={exp.id}
        className="pkmn-box pkmn-card pkmn-fade-up !p-0"
        style={{ "--accent": exp.badgeColor } as CSSProperties}
      >
        <div className="px-5 pt-5 pb-4 flex flex-col gap-2">
          <EntryHeader exp={exp} />
        </div>
        <div className="mx-5 pb-5 pt-4 border-t-2 border-dashed border-black/15">
          <EntryDetail entry={exp} accent={ACCENT} accentDark={ACCENT_DARK} />
          <div className="flex justify-between gap-2 pt-5">
            <button
              className="pkmn-btn text-[9px] tracking-wider disabled:opacity-40 disabled:pointer-events-none"
              onClick={() => onSelect(selected - 1)}
              disabled={selected === 0}
            >
              ◀ EARLIER
            </button>
            <button
              className="pkmn-btn text-[9px] tracking-wider disabled:opacity-40 disabled:pointer-events-none"
              onClick={() => onSelect(selected + 1)}
              disabled={selected === stops.length - 1}
            >
              LATER ▶
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

/** Lucario walking the road, one corner at a time, toward waypoint `target`. */
function Walker({ target }: { target: number }) {
  const [at, setAt] = useState(target);
  const [leg, setLeg] = useState({ ms: 0, facing: -1 });
  const [walking, setWalking] = useState(false);
  const atRef = useRef(target);
  const targetRef = useRef(target);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    targetRef.current = target;
    if (timer.current !== undefined) return; // already walking — it'll pick up the new target
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const step = () => {
      const from = atRef.current;
      const to = targetRef.current;
      if (from === to) {
        timer.current = undefined;
        setWalking(false);
        return;
      }
      const next = reduce ? to : from + Math.sign(to - from);
      const a = waypoints[from];
      const b = waypoints[next];
      const ms = reduce ? 0 : Math.max(60, (Math.abs(b.x - a.x) + Math.abs(b.y - a.y)) * WALK_MS_PER_UNIT);
      atRef.current = next;
      setLeg((l) => ({ ms, facing: b.x === a.x ? l.facing : b.x > a.x ? 1 : -1 }));
      setAt(next);
      setWalking(true);
      timer.current = window.setTimeout(step, ms);
    };
    step();
  }, [target]);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      timer.current = undefined;
    },
    [],
  );

  return (
    <span
      aria-hidden
      className={`pkmn-walker ${walking ? "is-walking" : ""}`}
      style={{ ...pct(waypoints[at]), transitionDuration: `${leg.ms}ms` } as CSSProperties}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={WALKER_SPRITE}
        alt=""
        className="pixelated"
        style={{ transform: `scaleX(${-leg.facing})` }}
      />
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* List view — the original expandable timeline                              */
/* -------------------------------------------------------------------------- */

function ListView({
  open,
  setOpen,
}: {
  open: Set<string>;
  setOpen: (fn: (prev: Set<string>) => Set<string>) => void;
}) {
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <ol className="pkmn-timeline flex flex-col gap-4 pkmn-stagger" style={{ "--stagger-base": "100ms" } as CSSProperties}>
      {experiences.map((exp) => {
        const isOpen = open.has(exp.id);
        return (
          <li key={exp.id} id={exp.id} className={`group flex gap-3 sm:gap-4 scroll-mt-6 ${isOpen ? "is-open" : ""}`}>
            <div
              className={`pkmn-badge mt-3 ${exp.current ? "is-current" : ""}`}
              style={{ "--accent": exp.badgeColor } as CSSProperties}
            >
              <BadgeIcon className="w-6 h-6 text-white" />
            </div>

            <article
              className="pkmn-box pkmn-card flex-1 min-w-0 !p-0"
              style={{ "--accent": exp.badgeColor } as CSSProperties}
            >
              <button
                className="w-full text-left px-5 pt-5 pb-4 flex flex-col gap-2 cursor-pointer"
                aria-expanded={isOpen}
                aria-controls={`${exp.id}-body`}
                onClick={() => toggle(exp.id)}
              >
                <EntryHeader exp={exp} chevron />
              </button>

              <div id={`${exp.id}-body`} className={`pkmn-collapse ${isOpen ? "is-open" : ""}`}>
                <div>
                  <div className="mx-5 pb-5 pt-4 border-t-2 border-dashed border-black/15">
                    <EntryDetail entry={exp} accent={ACCENT} accentDark={ACCENT_DARK} />
                  </div>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}

function EntryHeader({ exp, chevron = false }: { exp: Experience; chevron?: boolean }) {
  return (
    <>
      <div className="flex items-start gap-3 w-full">
        <OrgLogo initial={exp.logoInitial} accent={ACCENT_DARK} />
        <div className="min-w-0 flex-1">
          <h2 className="text-[11px] sm:text-[13px] tracking-wider leading-snug">{exp.role}</h2>
          <p className="mt-1 text-[9px] sm:text-[10px] text-pkmn-text-muted leading-snug">
            {exp.org} · {exp.location}
          </p>
        </div>
        {chevron && (
          <span className="pkmn-chevron text-[12px] mt-1 shrink-0" style={{ color: ACCENT_DARK }} aria-hidden>
            ▶
          </span>
        )}
      </div>
      <p className="pkmn-prose text-pkmn-text-muted italic">{exp.hook}</p>
      <div className="flex flex-wrap gap-1.5">
        <span className="pkmn-tag" style={{ "--tag-bg": ACCENT, "--tag-fg": "#3a2200" } as CSSProperties}>
          {exp.dateRange}
        </span>
        {exp.current && (
          <span className="pkmn-tag" style={{ "--tag-bg": "#58d868" } as CSSProperties}>
            ● NOW
          </span>
        )}
        {exp.meta.map((m) => (
          <span key={m} className="pkmn-tag">
            {m}
          </span>
        ))}
      </div>
    </>
  );
}
