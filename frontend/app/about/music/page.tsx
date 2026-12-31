import { CSSProperties } from "react";
import { PageFrame } from "../../_components/PageFrame";
import { MusicIcon } from "../../_components/MenuIcons";

const ACCENT = "var(--pkmn-proj)";
const ACCENT_DARK = "var(--pkmn-proj-dark)";

type Shelf = {
  genre: string;
  emoji: string;
  artists: string[];
  note: string;
};

const shelves: Shelf[] = [
  {
    genre: "INDIE / INDIE ROCK",
    emoji: "🎸",
    artists: ["Backseat Lovers", "Wallows", "Her's", "The Strokes", "Malcolm Todd", "aron!", "TV Girl"],
    note: "The go-to for coding sessions, long drives, and late night grind sessions",
  },
  {
    genre: "J-POP & ANIME OSTs",
    emoji: "🎌",
    artists: ["YOASOBI", "anri", "Masayoshi Takanaka", "insaneintherainmusic"],
    note: "Black Clover, Naruto, Hunter x Hunter, and Attack on Titan openings are amazing. insaneintherainmusic's jazz covers are also peak",
  },
  {
    genre: "ALSO PLAYS",
    emoji: "🎷",
    artists: ["Tenor Saxophone", "Soprano Saxophone"],
    note: "About 10 years on tenor sax, including 2 years with UCF's Video Game Music Ensemble performing video game and anime arrangements.",
  },
];

export default function MusicPage() {
  return (
    <PageFrame
      title="MUSIC"
      subtitle="CURRENT PARTY PLAYLIST"
      accent={ACCENT}
      accentDark={ACCENT_DARK}
      titleIcon={<MusicIcon className="w-6 h-6" />}
      backHref="/about"
    >
      <div className="grid gap-4 md:grid-cols-2 pkmn-stagger">
        {shelves.map((shelf) => (
          <article
            key={shelf.genre}
            className="pkmn-box pkmn-card flex flex-col gap-3"
            style={{ "--accent": ACCENT } as CSSProperties}
          >
            <header className="flex items-center gap-3 mt-1">
              <span className="pkmn-tile text-xl">{shelf.emoji}</span>
              <h2 className="text-[11px] sm:text-[13px] tracking-wider">{shelf.genre}</h2>
              <Equalizer />
            </header>

            <div className="flex flex-wrap gap-1.5">
              {shelf.artists.map((artist) => (
                <span
                  key={artist}
                  className="pkmn-tag transition-transform hover:-translate-y-0.5 hover:rotate-[-2deg]"
                  style={{ "--tag-bg": ACCENT_DARK, "--tag-fg": "white" } as CSSProperties}
                >
                  {artist}
                </span>
              ))}
            </div>

            <p className="pkmn-prose text-pkmn-text-muted flex-1">{shelf.note}</p>
          </article>
        ))}
      </div>
    </PageFrame>
  );
}

/** Tiny bouncing equalizer bars — "now playing" flair. */
function Equalizer() {
  return (
    <span aria-hidden className="ml-auto flex items-end gap-[3px] h-4">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="pkmn-eq w-[4px] rounded-sm"
          style={{ background: ACCENT, "--eq-delay": `${i * -0.27}s` } as CSSProperties}
        />
      ))}
    </span>
  );
}
