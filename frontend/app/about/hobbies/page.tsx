import { CSSProperties } from "react";
import { PageFrame } from "../../_components/PageFrame";
import { ClimbIcon } from "../../_components/MenuIcons";
import { Bullets } from "../../_components/EntryDetail";

const ACCENT = "var(--pkmn-exp)";
const ACCENT_DARK = "var(--pkmn-exp-dark)";

type Hobby = {
  title: string;
  emoji: string;
  subtitle: string;
  bullets: string[];
  /** Show a "photo coming soon" slot. */
  photo?: boolean;
};

const hobbies: Hobby[] = [
  {
    title: "ROCK CLIMBING",
    emoji: "🧗",
    subtitle: "UCF Rock Climbing Club · Aug 2025 — Present",
    bullets: [
      "Current grade: V5 — working toward V6",
      "Joined the UCF Rock Climbing Club in sophomore year",
      "Favorite styles: burly and strength-based problems",
    ],
    photo: true,
  },
  {
    title: "BUILDING HARDWARE",
    emoji: "🔧",
    subtitle: "ESP32 · Coming soon",
    bullets: ["Current build: an ESP32 climbing force tracker"],
    photo: true,
  },
  {
    title: "TENOR SAXOPHONE",
    emoji: "🎷",
    subtitle: "~10 years playing · UCF Video Game Music Ensemble since Aug 2024",
    bullets: [
      "About 10 years on tenor sax",
      "2 years performing with UCF's Video Game Music Ensemble",
      "Repertoire spans Zelda, classic game OSTs, and other game soundtracks",
      "Favorite thing about VGM: meeting other talented people with similar interests!",
    ],
    photo: true,
  },
  {
    title: "WATCHING ANIME",
    emoji: "📺",
    subtitle: "2 years watching · Shonen fan",
    bullets: [
      "Favorite type: shonen",
      "Favorites: Attack on Titan, Black Clover, and Hunter x Hunter",
      "Currently watching: Vinland Saga and Naruto",
    ],
  },
  {
    title: "LEARNING JAPANESE",
    emoji: "🗾",
    subtitle: "In progress",
    bullets: ["Currently learning Japanese"],
  },
];

export default function HobbiesPage() {
  return (
    <PageFrame
      title="HOBBIES"
      subtitle="SIDE ACTIVITIES OUTSIDE THE LAB"
      accent={ACCENT}
      accentDark={ACCENT_DARK}
      titleIcon={<ClimbIcon className="w-6 h-6" />}
      backHref="/about"
    >
      <div className="grid gap-4 md:grid-cols-2 pkmn-stagger">
        {hobbies.map((h) => (
          <article
            key={h.title}
            className="pkmn-box pkmn-card flex flex-col gap-3"
            style={{ "--accent": ACCENT } as CSSProperties}
          >
            <header className="flex items-start gap-3 mt-1">
              <span className="pkmn-tile text-2xl">{h.emoji}</span>
              <div>
                <h2 className="text-[12px] sm:text-[14px] tracking-wider">{h.title}</h2>
                <p className="pkmn-prose !text-[13px] text-pkmn-text-muted mt-1">{h.subtitle}</p>
              </div>
            </header>
            <Bullets items={h.bullets} color={ACCENT_DARK} />
            {h.photo && (
              <div
                className="mt-auto w-full h-32 rounded flex items-center justify-center text-[10px] text-pkmn-text-muted"
                style={{ background: "var(--pkmn-box-inner)", border: `2px dashed ${ACCENT_DARK}` }}
              >
                📸 PHOTO COMING SOON
              </div>
            )}
          </article>
        ))}
      </div>
    </PageFrame>
  );
}
