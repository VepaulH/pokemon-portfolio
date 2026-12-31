"use client";

import { CSSProperties, useState } from "react";
import { PageFrame } from "../_components/PageFrame";
import { DialogBox } from "../_components/DialogBox";
import { LightningIcon } from "../_components/MenuIcons";

const ACCENT = "var(--pkmn-skills)";
const ACCENT_DARK = "var(--pkmn-skills-dark)";

/**
 * SKILLS — themed as a "MOVE LIST" from the battle menu's FIGHT screen.
 * Each skill is a move with a TYPE, PP (years used), and POWER (proficiency).
 */

type Move = {
  name: string;
  type: SkillType;
  pp: number;
  ppMax: number;
  power: number;
};

type SkillType =
  | "LANGUAGE"
  | "FRONTEND"
  | "BACKEND"
  | "DATA"
  | "INFRA"
  | "AI"
  | "TOOLING";

const typeStyles: Record<SkillType, { bg: string; fg: string }> = {
  LANGUAGE: { bg: "var(--pkmn-accent-blue)", fg: "white" },
  FRONTEND: { bg: "var(--pkmn-accent-red)", fg: "white" },
  BACKEND: { bg: "var(--pkmn-grass-dark)", fg: "white" },
  DATA: { bg: "var(--pkmn-hp-yellow)", fg: "var(--pkmn-text)" },
  INFRA: { bg: "var(--pkmn-box-border)", fg: "white" },
  AI: { bg: "#a55dd8", fg: "white" },
  TOOLING: { bg: "var(--pkmn-dirt)", fg: "var(--pkmn-text)" },
};

const moves: Move[] = [
  { name: "PYTHON",      type: "LANGUAGE", pp: 3, ppMax: 10, power: 90 },
  { name: "TYPESCRIPT",  type: "LANGUAGE", pp: 2, ppMax: 10, power: 85 },
  { name: "JAVA",        type: "LANGUAGE", pp: 2, ppMax: 10, power: 75 },
  { name: "C",           type: "LANGUAGE", pp: 2, ppMax: 10, power: 70 },
  { name: "SQL",         type: "LANGUAGE", pp: 2, ppMax: 10, power: 72 },
  { name: "JAVASCRIPT",  type: "LANGUAGE", pp: 2, ppMax: 10, power: 80 },
  { name: "C++",         type: "LANGUAGE", pp: 1, ppMax: 10, power: 65 },
  { name: "REACT",       type: "FRONTEND", pp: 2, ppMax: 10, power: 88 },
  { name: "NEXT.JS",     type: "FRONTEND", pp: 2, ppMax: 10, power: 85 },
  { name: "TAILWIND",    type: "FRONTEND", pp: 2, ppMax: 10, power: 80 },
  { name: "FASTAPI",     type: "BACKEND",  pp: 2, ppMax: 10, power: 80 },
  { name: "POSTGRESQL",  type: "DATA",     pp: 2, ppMax: 10, power: 72 },
  { name: "PYTORCH",     type: "DATA",     pp: 2, ppMax: 10, power: 78 },
  { name: "NUMPY/PANDAS",type: "DATA",     pp: 2, ppMax: 10, power: 85 },
  { name: "SCIKIT-LEARN",type: "DATA",     pp: 2, ppMax: 10, power: 80 },
  { name: "QISKIT",      type: "DATA",     pp: 1, ppMax: 10, power: 60 },
  { name: "SQLITE",      type: "DATA",     pp: 1, ppMax: 10, power: 70 },
  { name: "MONGODB",     type: "DATA",     pp: 1, ppMax: 10, power: 65 },
  { name: "REDIS",       type: "DATA",     pp: 1, ppMax: 10, power: 60 },
  { name: "QDRANT",      type: "DATA",     pp: 1, ppMax: 10, power: 65 },
  { name: "SLURM/LINUX", type: "INFRA",    pp: 1, ppMax: 10, power: 70 },
  { name: "AZURE",       type: "INFRA",    pp: 1, ppMax: 10, power: 60 },
  { name: "TERRAFORM",   type: "INFRA",    pp: 1, ppMax: 10, power: 65 },
  { name: "DOCKER",      type: "INFRA",    pp: 1, ppMax: 10, power: 70 },
  { name: "PROMETHEUS/GRAFANA", type: "INFRA", pp: 1, ppMax: 10, power: 70 },
  { name: "VERCEL",      type: "INFRA",    pp: 1, ppMax: 10, power: 75 },
  { name: "LLM FINE-TUNING", type: "AI",   pp: 2, ppMax: 10, power: 75 },
  { name: "AI AGENTS",   type: "AI",       pp: 1, ppMax: 10, power: 80 },
  { name: "CLAUDE API/GEMINI", type: "AI", pp: 1, ppMax: 10, power: 80 },
  { name: "GIT/GITHUB",  type: "TOOLING",  pp: 3, ppMax: 10, power: 90 },
  { name: "GITHUB ACTIONS", type: "TOOLING", pp: 1, ppMax: 10, power: 70 },
  { name: "JIRA/AGILE",  type: "TOOLING",  pp: 1, ppMax: 10, power: 75 },
  { name: "CLAUDE CODE", type: "TOOLING",  pp: 1, ppMax: 10, power: 85 },
];

const FILTERS: ("ALL" | SkillType)[] = [
  "ALL",
  ...(Object.keys(typeStyles) as SkillType[]).filter((t) => moves.some((m) => m.type === t)),
];

export default function SkillsPage() {
  const [filter, setFilter] = useState<"ALL" | SkillType>("ALL");
  const shown = filter === "ALL" ? moves : moves.filter((m) => m.type === filter);

  return (
    <PageFrame
      title="SKILLS"
      subtitle="LEARNED MOVES — CHOOSE A MOVE"
      accent={ACCENT}
      accentDark={ACCENT_DARK}
      titleIcon={<LightningIcon className="w-6 h-6" />}
    >
      <DialogBox typewriter startDelay={500} speed={18}>
        Each move has a TYPE, PP (years used), and POWER (how comfortable I am
        with it). Higher POWER means deeper proficiency.
      </DialogBox>

      <div className="pkmn-box px-4 py-3 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by type">
        <span className="text-[10px] tracking-widest mr-1">TYPE</span>
        {FILTERS.map((f) => (
          <button
            key={f}
            className="pkmn-chip"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Re-keyed on filter change so the cards deal back in */}
      <div
        key={filter}
        className="grid gap-3 md:grid-cols-2 pkmn-stagger"
        style={{ "--stagger-base": "0ms" } as CSSProperties}
      >
        {shown.map((m, i) => (
          <article
            key={m.name}
            className="pkmn-box pkmn-card"
            style={{ "--accent": typeStyles[m.type].bg } as CSSProperties}
          >
            <header className="flex items-center justify-between gap-3 mt-1">
              <h2 className="text-[12px] sm:text-[14px] tracking-wider flex items-center gap-2">
                <span className="pkmn-tile !w-7 !h-7" style={{ "--accent": ACCENT } as CSSProperties}>
                  <LightningIcon className="w-4 h-4" />
                </span>
                {m.name}
              </h2>
              <span
                className="pkmn-tag"
                style={{ "--tag-bg": typeStyles[m.type].bg, "--tag-fg": typeStyles[m.type].fg } as CSSProperties}
              >
                {m.type}
              </span>
            </header>

            <Stat label="PP" value={`${m.pp}/${m.ppMax} YR`} ratio={m.pp / m.ppMax} color="var(--pkmn-accent-blue)" delay={200 + i * 60} />
            <Stat
              label="PWR"
              value={String(m.power)}
              ratio={m.power / 100}
              color={
                m.power >= 80
                  ? "var(--pkmn-hp-green)"
                  : m.power >= 50
                  ? "var(--pkmn-hp-yellow)"
                  : "var(--pkmn-hp-red)"
              }
              delay={300 + i * 60}
            />
          </article>
        ))}
      </div>
    </PageFrame>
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
    <div className="mt-3 grid grid-cols-[2.5rem_1fr_5.5rem] items-center gap-2 text-[10px] sm:text-[11px]">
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
