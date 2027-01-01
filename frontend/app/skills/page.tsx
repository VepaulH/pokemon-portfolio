"use client";

import { CSSProperties, KeyboardEvent, ReactNode, Ref, useMemo, useRef, useState } from "react";
import { PageFrame } from "../_components/PageFrame";
import { DialogBox } from "../_components/DialogBox";
import { BadgeIcon, LightningIcon } from "../_components/MenuIcons";
import { TransitionLink } from "../_components/Transition";
import { trainerName } from "../_components/pokemonData";
import { moves, skillTypes, typeStyles, usedIn, type Move, type SkillType } from "../_data/skills";
import { spriteUrl } from "../_data/projects";

const ACCENT = "var(--pkmn-skills)";
const ACCENT_DARK = "var(--pkmn-skills-dark)";

/**
 * SKILLS — the summary screen's KNOWN MOVES page. Pick a move (click, or
 * arrow keys) and the detail screen shows its stats plus every project and
 * role that used it, each linking straight to that entry.
 * Edit the moves in app/_data/skills.ts.
 */

type Filter = "ALL" | SkillType;

const typeVars = (t: SkillType) =>
  ({
    "--type-bg": typeStyles[t].bg,
    "--type-dark": typeStyles[t].dark,
    "--type-fg": typeStyles[t].fg,
  }) as CSSProperties;

export default function SkillsPage() {
  const [filter, setFilter] = useState<Filter>("ALL");
  const [selectedName, setSelectedName] = useState(moves[0].name);
  // Bumped on every pick so the dialog retypes + the disc spins again.
  const [pickCount, setPickCount] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const detailRef = useRef<HTMLElement>(null);

  const shown = filter === "ALL" ? moves : moves.filter((m) => m.type === filter);
  const selected = moves.find((m) => m.name === selectedName) ?? moves[0];
  const selectedIndex = shown.findIndex((m) => m.name === selected.name);

  const pick = (m: Move) => {
    if (m.name === selectedName) return;
    setSelectedName(m.name);
    setPickCount((n) => n + 1);
  };

  const changeFilter = (f: Filter) => {
    setFilter(f);
    const next = f === "ALL" ? moves : moves.filter((m) => m.type === f);
    if (!next.some((m) => m.name === selectedName)) pick(next[0]);
  };

  // Arrow keys move the cursor around the grid, like the in-game move list.
  const onGridKey = (e: KeyboardEvent) => {
    const cols = gridRef.current
      ? getComputedStyle(gridRef.current).gridTemplateColumns.split(" ").length
      : 1;
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    const from = Math.max(0, selectedIndex);
    const to = Math.max(0, Math.min(shown.length - 1, from + step));
    itemRefs.current[to]?.focus();
  };

  const onMoveClick = () => {
    // On phones the detail sits above the grid — bring it back into view.
    if (window.matchMedia("(max-width: 767px)").matches) {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <PageFrame
      title="SKILLS"
      subtitle="LEARNED MOVES — CHOOSE A MOVE"
      accent={ACCENT}
      accentDark={ACCENT_DARK}
      titleIcon={<LightningIcon className="w-6 h-6" />}
    >
      {pickCount === 0 ? (
        <DialogBox typewriter startDelay={500} speed={18}>
          Each move has a TYPE, PP (years used), and POWER (how comfortable I am
          with it). Higher POWER means deeper proficiency.
        </DialogBox>
      ) : (
        <DialogBox key={`used-${pickCount}`} typewriter speed={22}>
          <span className="text-pkmn-accent-blue">{trainerName}</span> used{" "}
          <span style={{ color: typeStyles[selected.type].dark }}>{selected.name}</span>!
        </DialogBox>
      )}

      <div className="pkmn-box overflow-hidden">
        <div className="pkmn-chip-row" role="group" aria-label="Filter by type">
          <FilterChip active={filter === "ALL"} onClick={() => changeFilter("ALL")} count={moves.length}>
            ALL
          </FilterChip>
          {skillTypes.map((t) => (
            <FilterChip
              key={t}
              type={t}
              active={filter === t}
              onClick={() => changeFilter(t)}
              count={moves.filter((m) => m.type === t).length}
            >
              {t}
            </FilterChip>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_340px] items-start">
        {/* Move grid — re-keyed on filter change so the buttons deal back in */}
        <div className="pkmn-box p-3 order-2 md:order-1">
          <div
            key={filter}
            ref={gridRef}
            role="listbox"
            aria-label="Moves"
            onKeyDown={onGridKey}
            className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 pkmn-stagger"
            style={{ "--stagger-base": "0ms" } as CSSProperties}
          >
            {shown.map((m, i) => (
              <button
                key={m.name}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                role="option"
                aria-selected={m.name === selected.name}
                tabIndex={m.name === selected.name || (selectedIndex < 0 && i === 0) ? 0 : -1}
                onFocus={() => pick(m)}
                onClick={() => {
                  pick(m);
                  onMoveClick();
                }}
                className="pkmn-move"
                style={typeVars(m.type)}
              >
                <span className="flex items-start gap-1 min-w-0">
                  <span className="pkmn-move-cursor" aria-hidden>
                    ▶
                  </span>
                  <span className="text-[9px] sm:text-[10px] tracking-wider leading-snug min-w-0">
                    {breakAtSlash(m.name)}
                  </span>
                </span>
                <span className="flex justify-between gap-2 text-[7px] sm:text-[8px] tracking-wider opacity-85">
                  <span>PWR {m.power}</span>
                  <span>
                    PP {m.pp}/{m.ppMax}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <MoveDetail ref={detailRef} move={selected} pickKey={pickCount} />
      </div>
    </PageFrame>
  );
}

function FilterChip({
  type,
  active,
  count,
  onClick,
  children,
}: {
  type?: SkillType;
  active: boolean;
  count: number;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      className="pkmn-chip pkmn-type-chip"
      aria-pressed={active}
      onClick={onClick}
      style={type ? typeVars(type) : undefined}
    >
      {type && <span className="pkmn-type-dot" aria-hidden />}
      {children}
      <span className="pkmn-chip-count">{count}</span>
    </button>
  );
}

function MoveDetail({
  ref,
  move,
  pickKey,
}: {
  ref: Ref<HTMLElement>;
  move: Move;
  pickKey: number;
}) {
  const usage = useMemo(() => usedIn(move), [move]);
  const tmNo = String(moves.indexOf(move) + 1).padStart(2, "0");
  const style = typeStyles[move.type];

  return (
    <aside
      ref={ref}
      className="pkmn-box overflow-hidden md:sticky md:top-4 order-1 md:order-2 scroll-mt-4"
    >
      {/* Type-colored header band with the TM disc */}
      <div className="pkmn-move-head" style={typeVars(move.type)}>
        <span key={`disc-${move.name}-${pickKey}`} className="pkmn-spin-in shrink-0">
          <TmDisc color={style.bg} className="w-11 h-11" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[8px] tracking-widest opacity-80">TM{tmNo}</p>
          <h2 className="mt-1 text-[12px] sm:text-[14px] tracking-wider leading-snug">
            {breakAtSlash(move.name)}
          </h2>
        </div>
        <span className="pkmn-tag shrink-0" style={{ "--tag-bg": "white", "--tag-fg": style.dark } as CSSProperties}>
          {move.type}
        </span>
      </div>

      <div key={move.name} className="px-4 pt-3 pb-4 flex flex-col gap-4">
        <div>
          <Stat
            label="PWR"
            value={String(move.power)}
            ratio={move.power / 100}
            color={
              move.power >= 80
                ? "var(--pkmn-hp-green)"
                : move.power >= 50
                ? "var(--pkmn-hp-yellow)"
                : "var(--pkmn-hp-red)"
            }
            delay={120}
          />
          <Stat
            label="PP"
            value={`${move.pp}/${move.ppMax} YR`}
            ratio={move.pp / move.ppMax}
            color="var(--pkmn-accent-blue)"
            delay={220}
          />
        </div>

        <section className="flex flex-col gap-2">
          <h3 className="text-[10px] tracking-widest flex items-center gap-2">
            <span aria-hidden style={{ color: style.dark }}>
              ▶
            </span>
            USED IN
            <span className="pkmn-chip-count !ml-0">{usage.length}</span>
            <span aria-hidden className="flex-1 h-0.5 rounded" style={{ background: style.dark, opacity: 0.25 }} />
          </h3>

          {usage.length === 0 ? (
            <p className="text-[9px] tracking-wider text-pkmn-text-muted py-2">NO LINKED ENTRIES YET</p>
          ) : (
            <ul className="flex flex-col gap-1.5 pkmn-stagger" style={{ "--stagger-base": "80ms" } as CSSProperties}>
              {usage.map((u) => (
                <li key={u.id}>
                  <TransitionLink href={u.href} accent={style.bg} className="pkmn-usage group">
                    {u.sprite !== undefined ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={spriteUrl(u.sprite)} alt="" className="pixelated w-10 h-10 -my-1.5 shrink-0" />
                    ) : (
                      <span
                        className="w-8 h-8 mx-1 shrink-0 rounded-full border-2 border-pkmn-box-border flex items-center justify-center"
                        style={{ background: u.color }}
                      >
                        <BadgeIcon className="w-4 h-4 text-white" />
                      </span>
                    )}
                    <span className="min-w-0 flex-1 flex flex-col gap-1">
                      <span className="text-[9px] sm:text-[10px] tracking-wider leading-snug">{u.title}</span>
                      <span className="text-[7px] sm:text-[8px] tracking-wider text-pkmn-text-muted leading-snug">
                        {u.kind === "PROJECT" ? `PROJECT ${u.subtitle}` : u.subtitle}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="text-[10px] transition-transform group-hover:translate-x-1"
                      style={{ color: style.dark }}
                    >
                      ▶
                    </span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </aside>
  );
}

function Stat({
  label,
  value,
  ratio,
  color,
  delay,
}: {
  label: string;
  value: string;
  ratio: number;
  color: string;
  delay: number;
}) {
  return (
    <div className="mt-2 grid grid-cols-[2.5rem_1fr_5rem] items-center gap-2 text-[10px]">
      <span className="text-pkmn-text-muted">{label}</span>
      <div className="pkmn-hp-track">
        <div
          className="pkmn-hp-fill pkmn-bar-grow"
          style={{ width: `${ratio * 100}%`, background: color, "--bar-delay": `${delay}ms` } as CSSProperties}
        />
      </div>
      <span className="text-right whitespace-nowrap">{value}</span>
    </div>
  );
}

/** Lets "PROMETHEUS/GRAFANA" wrap after the slash rather than mid-word. */
const breakAtSlash = (name: string) => name.replaceAll("/", "/\u200B");

/** A TM disc in the move's type color. */
function TmDisc({ color, className = "" }: { color: string; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <circle cx="16" cy="16" r="14.5" fill={color} stroke="#202020" strokeWidth="2" />
      <circle cx="16" cy="16" r="9.5" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="3" />
      <path d="M6.5 11.5 A11 11 0 0 1 13 5.6" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
      <circle cx="16" cy="16" r="4" fill="#f8f8f8" stroke="#202020" strokeWidth="2" />
    </svg>
  );
}
