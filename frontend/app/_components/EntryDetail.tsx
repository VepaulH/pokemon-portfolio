import { CSSProperties, ReactNode } from "react";

/**
 * Shared shape + renderer for long-form portfolio entries (projects and roles):
 * an overview paragraph, "what I built" bullets, results, the stack, and links.
 */
export type Entry = {
  /** One-line hook shown under the title. */
  hook: string;
  /** Short facts — dates, team size, event — shown as tags. */
  meta: string[];
  overview: string;
  /** Heading for `built` — e.g. "WHAT I BUILT", "WHAT I'M DOING". */
  builtLabel?: string;
  built: string[];
  results?: string[];
  stack: string[];
  links?: { label: string; href: string }[];
  /** Small italic footnote, e.g. "In progress". */
  note?: string;
};

type Props = {
  entry: Entry;
  accent: string;
  accentDark: string;
};

// Stack tags get a little type-colored dot, picked deterministically per name.
const DOT_COLORS = [
  "var(--pkmn-proj)",
  "var(--pkmn-about)",
  "var(--pkmn-skills)",
  "var(--pkmn-exp)",
  "#a55dd8",
  "#e8749a",
  "#3fb8b0",
];
function dotColor(label: string) {
  let h = 0;
  for (const c of label) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return DOT_COLORS[h % DOT_COLORS.length];
}

export function EntryDetail({ entry, accent, accentDark }: Props) {
  return (
    <div className="flex flex-col gap-4">
      <p className="pkmn-prose">{entry.overview}</p>

      <Section label={entry.builtLabel ?? "WHAT I BUILT"} color={accentDark}>
        <Bullets items={entry.built} marker="▸" color={accentDark} />
      </Section>

      {entry.results && entry.results.length > 0 && (
        <Section label="RESULTS" color={accentDark}>
          <ul className="grid gap-2">
            {entry.results.map((r) => (
              <li
                key={r}
                className="pkmn-prose flex gap-2.5 rounded-md px-3 py-2 border-2 border-pkmn-box-border"
                style={{ background: "#fff8dc" }}
              >
                <span aria-hidden className="shrink-0" style={{ color: accentDark }}>
                  ★
                </span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {entry.stack.length > 0 && (
        <Section label="STACK" color={accentDark}>
          <div className="flex flex-wrap gap-1.5">
            {entry.stack.map((s) => (
              <span key={s} className="pkmn-tag">
                <span
                  aria-hidden
                  className="inline-block w-2 h-2 rounded-full border border-pkmn-box-border"
                  style={{ background: dotColor(s) }}
                />
                {s}
              </span>
            ))}
          </div>
        </Section>
      )}

      {entry.note && (
        <p className="pkmn-prose italic text-pkmn-text-muted">{entry.note}</p>
      )}

      {entry.links && entry.links.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {entry.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="pkmn-btn text-[10px] tracking-wider"
              style={
                {
                  "--btn-bg": accent,
                  "--btn-dark": accentDark,
                  "--btn-fg": "#ffffff",
                } as CSSProperties
              }
            >
              ▶ {l.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function Section({
  label,
  color,
  children,
}: {
  label: string;
  color: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-[10px] sm:text-[11px] tracking-widest flex items-center gap-2">
        <span aria-hidden style={{ color }}>
          ▶
        </span>
        {label}
        <span aria-hidden className="flex-1 h-0.5 rounded" style={{ background: color, opacity: 0.25 }} />
      </h3>
      {children}
    </section>
  );
}

export function Bullets({
  items,
  marker = "▸",
  color,
}: {
  items: string[];
  marker?: string;
  color: string;
}) {
  return (
    <ul className="space-y-2">
      {items.map((b) => (
        <li key={b} className="pkmn-prose flex gap-2.5">
          <span aria-hidden className="shrink-0" style={{ color }}>
            {marker}
          </span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}
