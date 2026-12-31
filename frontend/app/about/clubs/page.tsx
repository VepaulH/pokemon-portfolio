import { CSSProperties } from "react";
import { PageFrame } from "../../_components/PageFrame";
import { ClubIcon } from "../../_components/MenuIcons";
import { Bullets } from "../../_components/EntryDetail";

const ACCENT = "var(--pkmn-skills)";
const ACCENT_DARK = "var(--pkmn-skills-dark)";

type Club = {
  name: string;
  role: string;
  dates: string;
  emoji: string;
  /** Optional one-liner shown under the role. */
  hook?: string;
  description: string;
  bullets?: string[];
  /** Span both columns. */
  featured?: boolean;
};

const clubs: Club[] = [
  {
    name: "AMERICAN STATISTICAL ASSOCIATION @ UCF",
    role: "PRESIDENT",
    dates: "AUG 2026 — PRESENT",
    emoji: "📊",
    hook: "Building a home for students who love data.",
    description:
      "I lead UCF's student chapter of the American Statistical Association, a club of 250+ members, with an 11-person executive board. My focus this year is turning a large membership into an active community through hands-on technical programming.",
    bullets: [
      "Setting the semester's direction for events and technical programming with the executive board.",
      "Hosted the club's first general body meeting with 30+ attendees.",
      "Rebuilt the club's planning processes when the prior board went inactive, keeping events and operations on track.",
      "Organizing joint technical projects with the Math and Quant Finance clubs, and planning a datathon.",
      "Leading an 8-member Chess Analytics project that uses millions of Lichess games to study how people play chess: tilt, openings by rating, a \"Guess Your Rating\" model, and a human-like move-prediction bot.",
    ],
    featured: true,
  },
  {
    name: "UCF VIDEO GAME MUSIC ENSEMBLE",
    role: "MEMBER — TENOR SAXOPHONE",
    dates: "AUG 2024 — PRESENT",
    emoji: "🎷",
    description:
      "Two years playing tenor sax in UCF's VGM Ensemble — performing arrangements from iconic video game soundtracks. From Zelda to Pokemon, if it has a melody, we've probably covered it.",
  },
  {
    name: "UCF ROCK CLIMBING CLUB",
    role: "MEMBER",
    dates: "AUG 2025 — PRESENT",
    emoji: "🧗",
    description:
      "Joined the climbing club in my sophomore year and haven't looked down since (except for wrist injuries sadly). Currently climbing V5, working toward V6.",
  },
  {
    name: "KNIGHTHACKS",
    role: "MEMBER / HACKATHON PARTICIPANT",
    dates: "AUG 2024 — PRESENT",
    emoji: "⚔️",
    description:
      "Competing in UCF's flagship hackathon: at KnightHacks VIII my team built TouchGrass, a nature scavenger hunt powered by Gemini image recognition, and at Knight Hacks in Oct 2026 we built Gatesmith, a quantum circuit optimization platform.",
  },
];

export default function ClubsPage() {
  return (
    <PageFrame
      title="CLUBS"
      subtitle="GUILDS JOINED ALONG THE JOURNEY"
      accent={ACCENT}
      accentDark={ACCENT_DARK}
      titleIcon={<ClubIcon className="w-6 h-6" />}
      backHref="/about"
    >
      <div className="grid gap-4 md:grid-cols-2 pkmn-stagger">
        {clubs.map((club) => (
          <article
            key={club.name}
            className={`pkmn-box pkmn-card flex flex-col gap-3 ${club.featured ? "md:col-span-2" : ""}`}
            style={{ "--accent": ACCENT } as CSSProperties}
          >
            <header className="flex items-start gap-3 mt-1">
              <span className="pkmn-tile text-2xl">{club.emoji}</span>
              <div className="min-w-0 flex-1">
                <h2 className="text-[11px] sm:text-[12px] tracking-wider leading-snug">{club.name}</h2>
                <p className="mt-1 text-[10px] sm:text-[11px] text-pkmn-text-muted">{club.role}</p>
              </div>
              <span
                className="pkmn-tag hidden sm:inline-flex"
                style={{ "--tag-bg": ACCENT, "--tag-fg": "#0e2a0e" } as CSSProperties}
              >
                {club.dates}
              </span>
            </header>
            <span
              className="pkmn-tag self-start sm:hidden"
              style={{ "--tag-bg": ACCENT, "--tag-fg": "#0e2a0e" } as CSSProperties}
            >
              {club.dates}
            </span>
            {club.hook && <p className="pkmn-prose italic text-pkmn-text-muted">{club.hook}</p>}
            <p className="pkmn-prose flex-1">{club.description}</p>
            {club.bullets && <Bullets items={club.bullets} color={ACCENT_DARK} />}
          </article>
        ))}
      </div>
    </PageFrame>
  );
}
