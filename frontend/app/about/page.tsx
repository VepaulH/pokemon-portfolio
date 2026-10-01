import { CSSProperties } from "react";
import { HoennScene } from "../_components/HoennScene";
import { DialogBox } from "../_components/DialogBox";
import { MenuBox, type MenuOption } from "../_components/MenuBox";
import {
  TrainerCardIcon,
  ClubIcon,
  ClimbIcon,
  MusicIcon,
  PokedexIcon,
  TrophyIcon,
  BackArrowIcon,
} from "../_components/MenuIcons";
import { trainerName } from "../_components/pokemonData";

const ACCENT = "var(--pkmn-about)";

const menuOptions: MenuOption[] = [
  {
    label: "TRAINER",
    href: "/about/trainer",
    bg: "var(--pkmn-about)",
    dark: "var(--pkmn-about-dark)",
    fg: "#ffffff",
    icon: <TrainerCardIcon className="w-5 h-5" />,
  },
  {
    label: "CLUBS",
    href: "/about/clubs",
    bg: "var(--pkmn-skills)",
    dark: "var(--pkmn-skills-dark)",
    fg: "#0e2a0e",
    icon: <ClubIcon className="w-5 h-5" />,
  },
  {
    label: "HOBBIES",
    href: "/about/hobbies",
    bg: "var(--pkmn-exp)",
    dark: "var(--pkmn-exp-dark)",
    fg: "#3a2200",
    icon: <ClimbIcon className="w-5 h-5" />,
  },
  {
    label: "MUSIC",
    href: "/about/music",
    bg: "var(--pkmn-proj)",
    dark: "var(--pkmn-proj-dark)",
    fg: "#ffffff",
    icon: <MusicIcon className="w-5 h-5" />,
  },
  {
    label: "POKéDEX",
    href: "/about/pokemon",
    bg: "var(--pkmn-accent-red)",
    dark: "#8b0000",
    fg: "#ffffff",
    icon: <PokedexIcon className="w-4 h-4" />,
  },
  {
    label: "WINS",
    href: "/about/wins",
    bg: "var(--pkmn-hp-yellow)",
    dark: "#b89000",
    fg: "#3a2200",
    icon: <TrophyIcon className="w-4 h-4" />,
  },
  {
    label: "BACK TO HOME",
    href: "/",
    bg: "var(--pkmn-box-border)",
    dark: "#000000",
    fg: "#ffffff",
    icon: <BackArrowIcon className="w-4 h-4" />,
    wide: true,
  },
];

export default function AboutMenuPage() {
  return (
    <>
      <HoennScene dim={0.45} blur={3} />
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="pkmn-console w-full max-w-[860px]">
          <div className="pkmn-console-screen">
            <div
              className="pkmn-ball-pattern relative w-full overflow-hidden rounded-sm flex items-center justify-center"
              style={{ aspectRatio: "5 / 3" }}
            >
              <div className="pkmn-box pkmn-pop px-6 py-5 text-center" style={{ "--delay": "250ms" } as CSSProperties}>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span
                    className="pkmn-tile pkmn-spin-in"
                    style={{ "--accent": ACCENT, "--delay": "450ms" } as CSSProperties}
                  >
                    <TrainerCardIcon className="w-6 h-6" />
                  </span>
                  <h1 className="text-[16px] sm:text-[20px] tracking-widest">ABOUT ME</h1>
                </div>
                <p className="text-[10px] sm:text-[11px] text-pkmn-text-muted">
                  CHOOSE A CATEGORY<span className="pkmn-blink">_</span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-9 gap-3">
            <div className="sm:col-span-5">
              <DialogBox showContinueArrow typewriter startDelay={600} className="h-full">
                What would you like to know about{" "}
                <span style={{ color: ACCENT }}>{trainerName}</span>?
              </DialogBox>
            </div>
            <div className="sm:col-span-4">
              <MenuBox options={menuOptions} enterDelay={350} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
