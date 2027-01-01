import { experiences } from "./experience";
import { projects } from "./projects";

/**
 * SKILLS data — each skill is a "move" with a TYPE, PP (years used) and
 * POWER (proficiency).
 *
 * "USED IN" on /skills is worked out automatically: a move matches any
 * project / role whose `stack` contains one of its names. The name is split
 * on "/" (so "NUMPY/PANDAS" matches "NumPy" and "Pandas"), matching ignores
 * case, and a trailing version is fine ("REACT" matches "React 19").
 *   - `aliases`: extra stack names that count as this move.
 *   - `alsoIn`:  entry ids to link even when the stack doesn't mention it.
 */

export type SkillType =
  | "LANGUAGE"
  | "FRONTEND"
  | "BACKEND"
  | "DATA"
  | "INFRA"
  | "AI"
  | "TOOLING";

export type Move = {
  name: string;
  type: SkillType;
  pp: number;
  ppMax: number;
  power: number;
  aliases?: string[];
  alsoIn?: string[];
};

export const typeStyles: Record<SkillType, { bg: string; dark: string; fg: string }> = {
  LANGUAGE: { bg: "#3e6fd8", dark: "#24469a", fg: "#ffffff" },
  FRONTEND: { bg: "#e0473c", dark: "#9c2620", fg: "#ffffff" },
  BACKEND: { bg: "#3f9a45", dark: "#25682b", fg: "#ffffff" },
  DATA: { bg: "#f2c230", dark: "#b08500", fg: "#3a2a00" },
  INFRA: { bg: "#6c7d94", dark: "#434f61", fg: "#ffffff" },
  AI: { bg: "#a55dd8", dark: "#6b3a99", fg: "#ffffff" },
  TOOLING: { bg: "#d2a45c", dark: "#8f6a2c", fg: "#3a2600" },
};

export const moves: Move[] = [
  { name: "PYTHON",      type: "LANGUAGE", pp: 3, ppMax: 10, power: 90 },
  { name: "TYPESCRIPT",  type: "LANGUAGE", pp: 2, ppMax: 10, power: 85 },
  { name: "JAVA",        type: "LANGUAGE", pp: 2, ppMax: 10, power: 75 },
  { name: "C",           type: "LANGUAGE", pp: 2, ppMax: 10, power: 70 },
  { name: "SQL",         type: "LANGUAGE", pp: 2, ppMax: 10, power: 72, aliases: ["PostgreSQL", "SQLite"] },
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
  { name: "LLM FINE-TUNING", type: "AI",   pp: 2, ppMax: 10, power: 75, aliases: ["LLaMA-3.1-8B", "Mistral-7B", "Qwen3-8B"] },
  { name: "AI AGENTS",   type: "AI",       pp: 1, ppMax: 10, power: 80, aliases: ["Fetch.ai"], alsoIn: ["bny-swe"] },
  { name: "CLAUDE API/GEMINI", type: "AI", pp: 1, ppMax: 10, power: 80, aliases: ["Google Gemini"] },
  { name: "GIT/GITHUB",  type: "TOOLING",  pp: 3, ppMax: 10, power: 90 },
  { name: "GITHUB ACTIONS", type: "TOOLING", pp: 1, ppMax: 10, power: 70 },
  { name: "JIRA/AGILE",  type: "TOOLING",  pp: 1, ppMax: 10, power: 75 },
  { name: "CLAUDE CODE", type: "TOOLING",  pp: 1, ppMax: 10, power: 85 },
];

export const skillTypes = (Object.keys(typeStyles) as SkillType[]).filter((t) =>
  moves.some((m) => m.type === t),
);

/* -------------------------------------------------------------------------- */
/* USED IN                                                                    */
/* -------------------------------------------------------------------------- */

export type Usage = {
  kind: "PROJECT" | "EXPERIENCE";
  id: string;
  title: string;
  subtitle: string;
  href: string;
  /** PokeAPI sprite id (projects). */
  sprite?: number;
  /** Badge color (experience). */
  color?: string;
};

const norm = (s: string) => s.toLowerCase().trim().replace(/\s+/g, " ");

function matches(move: Move, stackItem: string) {
  const item = norm(stackItem);
  const names = [...move.name.split("/"), ...(move.aliases ?? [])].map(norm);
  return names.some((n) => item === n || item.startsWith(`${n} `));
}

const entries: { usage: Usage; stack: string[] }[] = [
  ...projects.map((p) => ({
    stack: p.stack,
    usage: {
      kind: "PROJECT" as const,
      id: p.id,
      title: p.name,
      subtitle: p.no,
      href: `/projects#${p.id}`,
      sprite: p.sprite,
    },
  })),
  ...experiences.map((e) => ({
    stack: e.stack,
    usage: {
      kind: "EXPERIENCE" as const,
      id: e.id,
      title: e.org.split(" — ")[0],
      subtitle: e.role,
      href: `/experience#${e.id}`,
      color: e.badgeColor,
    },
  })),
];

export function usedIn(move: Move): Usage[] {
  return entries
    .filter((e) => move.alsoIn?.includes(e.usage.id) || e.stack.some((s) => matches(move, s)))
    .map((e) => e.usage);
}
