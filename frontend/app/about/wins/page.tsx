import { CSSProperties } from "react";
import { PageFrame } from "../../_components/PageFrame";
import { TrophyIcon } from "../../_components/MenuIcons";

const ACCENT = "var(--pkmn-hp-yellow)";
const ACCENT_DARK = "#b89000";

type Win = {
  title: string;
  subtitle: string;
  emoji: string;
  detail: string;
};

const wins: Win[] = [
  {
    title: "PRESIDENT'S + DEAN'S LIST — UCF",
    subtitle: "Academic Excellence",
    emoji: "🎓",
    detail: "Named to both the President's List (a 4.0 semester GPA) and the Dean's List at UCF's Burnett Honors College, with a 3.89 cumulative GPA.",
  },
  {
    title: "BRIGHT FUTURES + UCF MERIT SCHOLAR",
    subtitle: "Scholarships",
    emoji: "🏅",
    detail: "Bright Futures Scholar and recipient of the UCF Merit Scholarship.",
  },
  {
    title: "ICLR 2027 — UNDER REVIEW",
    subtitle: "Research Achievement",
    emoji: "🧠",
    detail: "Co-authored TopoTuner, a paper on arXiv and under review at ICLR 2027 that uses topology to decide which parts of an LLM are worth fine-tuning — competitive with full fine-tuning while training only 1–2% of parameters, and ahead of LoRA in 7 of 9 settings.",
  },
  {
    title: "RETURNING INTERN + TEAM LEAD — BNY",
    subtitle: "Career Achievement",
    emoji: "🏦",
    detail: "Invited back to BNY for a second internship (Fall 2026), this time as an Infrastructure Engineer Intern and selected as my team's lead — after a spring term building an AI incident-response system presented to 40+ BNY employees.",
  },
  {
    title: "PRESIDENT — ASA @ UCF",
    subtitle: "Leadership Achievement",
    emoji: "📊",
    detail: "Leading UCF's student chapter of the American Statistical Association — 250+ members and an 11-person executive board — including an 8-member Chess Analytics project built on millions of Lichess games.",
  },
  {
    title: "TOP 500 — HYPIXEL BEDWARS",
    subtitle: "Gaming Achievement · 2021",
    emoji: "🎮",
    detail: "Peaked top 500 on Hypixel BedWars leaderboards in 2021. Maybe I played a bit too much.",
  },
  {
    title: "V5 CLIMBER",
    subtitle: "Athletic Achievement",
    emoji: "🧗",
    detail: "Reached V5 grade in bouldering (in my gym). Working toward v6+.",
  },
  {
    title: "3× ALL-COUNTY BAND",
    subtitle: "Musical Achievement",
    emoji: "🎷",
    detail: "Selected for All-County Band three times — a competitive honor awarded to top musicians across the county.",
  },
];

export default function WinsPage() {
  return (
    <PageFrame
      title="WINS"
      subtitle="HALL OF FAME — BATTLES WON"
      accent={ACCENT}
      accentDark={ACCENT_DARK}
      titleIcon={<TrophyIcon className="w-6 h-6" />}
      backHref="/about"
    >
      <div className="grid gap-4 md:grid-cols-2 pkmn-stagger">
        {wins.map((win) => (
          <article
            key={win.title}
            className="pkmn-box pkmn-card flex flex-col gap-3"
            style={{ "--accent": ACCENT } as CSSProperties}
          >
            <header className="flex items-start gap-3 mt-1">
              <span className="pkmn-tile text-xl" style={{ color: "#3a2200" }}>
                {win.emoji}
              </span>
              <div className="min-w-0">
                <h2 className="text-[11px] sm:text-[13px] tracking-wider leading-snug">{win.title}</h2>
                <p className="mt-1 text-[9px] sm:text-[10px] text-pkmn-text-muted">{win.subtitle}</p>
              </div>
            </header>
            <p className="pkmn-prose flex-1">{win.detail}</p>
          </article>
        ))}
      </div>
    </PageFrame>
  );
}
