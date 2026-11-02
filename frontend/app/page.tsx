"use client";

import { CSSProperties, ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { BattleGrass } from "./_components/BattleGrass";
import { BattleHud } from "./_components/BattleHud";
import { CardModal } from "./_components/CardModal";
import { DialogBox } from "./_components/DialogBox";
import { HoennScene } from "./_components/HoennScene";
import { MenuBox, type MenuOption } from "./_components/MenuBox";
import { ResumeButton } from "./_components/ResumeButton";
import {
  BadgeIcon,
  LightningIcon,
  PokeballIcon,
  TrainerCardIcon,
} from "./_components/MenuIcons";
import {
  opponentPokemon,
  playerPokemon,
  trainerName,
} from "./_components/pokemonData";

const menuOptions: MenuOption[] = [
  {
    label: "EXPERIENCE",
    href: "/experience",
    bg: "var(--pkmn-exp)",
    dark: "var(--pkmn-exp-dark)",
    fg: "#3a2200",
    icon: <BadgeIcon className="w-5 h-5" />,
  },
  {
    label: "PROJECTS",
    href: "/projects",
    bg: "var(--pkmn-proj)",
    dark: "var(--pkmn-proj-dark)",
    fg: "#ffffff",
    icon: <PokeballIcon className="w-5 h-5" />,
  },
  {
    label: "ABOUT ME",
    href: "/about",
    bg: "var(--pkmn-about)",
    dark: "var(--pkmn-about-dark)",
    fg: "#ffffff",
    icon: <TrainerCardIcon className="w-5 h-5" />,
  },
  {
    label: "SKILLS",
    href: "/skills",
    bg: "var(--pkmn-skills)",
    dark: "var(--pkmn-skills-dark)",
    fg: "#0e2a0e",
    icon: <LightningIcon className="w-5 h-5" />,
  },
];

const AURA_SPHERE_DAMAGE = 30;

/** The long intro only plays on the first visit of a session (resets on reload). */
let introPlayed = false;

type Modal = { image: string; message: string; large?: boolean } | null;
type OppState = "idle" | "hit" | "lunge" | "fainted";
type Line = { text: ReactNode; delay?: number };

const name = (n: string) => <span className="text-pkmn-accent-blue">{n}</span>;
const foe = (n: string) => <span className="text-pkmn-accent-red">{n}</span>;
const prompt: Line = { text: <>What will {name(trainerName)} do?</> };

export default function BattleScreen() {
  const [intro] = useState<"full" | "quick">(() => (introPlayed ? "quick" : "full"));
  const [modal, setModal] = useState<Modal>(null);
  const [line, setLine] = useState<Line>(
    intro === "full"
      ? { text: <>Wild {foe(opponentPokemon.name)} appeared!</>, delay: 1300 }
      : { ...prompt, delay: 500 },
  );
  const [lineKey, setLineKey] = useState(0);
  const [oppHp, setOppHp] = useState(opponentPokemon.hpCurrent);
  const [oppState, setOppState] = useState<OppState>("idle");
  const [oppSpawn, setOppSpawn] = useState(0);
  const [playerState, setPlayerState] = useState<"idle" | "lunge" | "hit">("idle");
  const [projectile, setProjectile] = useState(0);
  const [flash, setFlash] = useState(intro === "full" ? 1 : 0);
  const [shaking, setShaking] = useState(false);
  const busy = useRef(false);
  const timers = useRef<number[]>([]);

  const at = useCallback((ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const say = useCallback((l: Line) => {
    setLine(l);
    setLineKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (intro === "full") {
      busy.current = true;
      at(2000, () => say({ text: <>Go! {name(playerPokemon.name)}!</> }));
      at(3100, () => {
        say(prompt);
        busy.current = false;
      });
    }
    introPlayed = true;
    const pending = timers.current;
    return () => pending.forEach(window.clearTimeout);
  }, [intro, at, say]);

  const attack = () => {
    if (busy.current) return;
    busy.current = true;
    const hpAfter = Math.max(0, oppHp - AURA_SPHERE_DAMAGE);

    say({ text: <>{name(playerPokemon.name)} used AURA SPHERE!</> });
    setPlayerState("lunge");
    setProjectile((p) => p + 1);
    at(450, () => {
      setPlayerState("idle");
      setProjectile(0);
      setOppState("hit");
      setShaking(true);
      setOppHp(hpAfter);
    });
    at(1100, () => {
      setShaking(false);
      if (hpAfter > 0) {
        setOppState("idle");
        // Fighting vs. Fairy — Gardevoir resists it.
        say({ text: "It's not very effective…" });
        setModal({ image: "/Lucario_Pages.jpg", message: "LUCARIO COLLECTION:", large: true });
        at(1400, () => {
          say(prompt);
          busy.current = false;
        });
        return;
      }
      setOppState("fainted");
      say({ text: <>Foe {foe(opponentPokemon.name)} fainted!</> });
      at(1700, () => {
        setOppHp(opponentPokemon.hpMax);
        setOppState("idle");
        setOppSpawn((s) => s + 1);
        say({ text: <>Another wild {foe(opponentPokemon.name)} appeared!</>, delay: 900 });
      });
      at(3900, () => {
        say(prompt);
        busy.current = false;
      });
    });
  };

  const gardevoirMove = () => {
    if (busy.current) return;
    busy.current = true;
    say({ text: <>Foe {foe(opponentPokemon.name)} used DAZZLING GLEAM!</> });
    setOppState("lunge");
    at(300, () => setFlash((f) => f + 1));
    at(450, () => {
      setOppState("idle");
      setPlayerState("hit");
    });
    at(1200, () => {
      setPlayerState("idle");
      say(prompt);
      setModal({
        image: "/Gardevoir.jpg",
        message: "YOU FOUND MY EASTER EGG! HERE'S MY FAV GARDEVOIR CARD 🎴",
      });
      busy.current = false;
    });
  };

  const oppClass = {
    idle: "",
    hit: "is-hit",
    lunge: "is-lunge-down",
    fainted: "is-fainted",
  }[oppState];
  const playerClass = { idle: "", lunge: "is-lunge-up", hit: "is-hit" }[playerState];

  return (
    <>
      {modal && (
        <CardModal
          image={modal.image}
          message={modal.message}
          large={modal.large}
          onClose={() => setModal(null)}
        />
      )}
      <HoennScene />

      <div className="flex-1 flex items-center justify-center px-4 py-3">
        {/* "3DS console" — battle window + controls stacked vertically, centered on the Hoenn scene */}
        <div className="pkmn-console w-full max-w-[760px]">
          {/* Battle window — 5:3 aspect ratio, matching the 3DS top screen */}
          <div className="pkmn-console-screen">
            <div
              className={`battle relative w-full overflow-hidden rounded-sm ${shaking ? "is-shaking" : ""}`}
              data-intro={intro}
              style={{ aspectRatio: "5 / 3" }}
            >
              <BattleGrass />

              {/* Opponent HUD — top-left */}
              <div className="opp-hud absolute top-3 left-3 sm:top-4 sm:left-4 scale-[0.78] origin-top-left sm:scale-90">
                <BattleHud
                  pokemon={opponentPokemon}
                  hp={oppHp}
                  fillDelay={intro === "full" ? 1500 : 900}
                />
              </div>

              {/* Opponent sprite + platform */}
              <div
                key={`opp-${oppSpawn}`}
                className="opp-sprite absolute top-14 right-6 sm:top-20 sm:right-12 flex flex-col items-center"
              >
                <div className={`relative z-10 ${oppClass}`}>
                  <button
                    type="button"
                    className="pkmn-sprite-btn block"
                    onClick={gardevoirMove}
                    aria-label={`${opponentPokemon.name} — reveal a card`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={opponentPokemon.spriteUrl}
                      alt=""
                      className="pkmn-bob pixelated w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[2px_3px_0_rgba(0,0,0,0.3)]"
                    />
                  </button>
                </div>
                <div className="-mt-7 sm:-mt-8 w-28 h-7 sm:w-32 sm:h-8">
                  <div className="pkmn-platform" />
                </div>
              </div>

              {/* Player sprite + platform — bottom-left */}
              <div className="player-sprite absolute bottom-2 left-4 sm:bottom-3 sm:left-6 flex flex-col items-center">
                <div className={`relative z-10 ${playerClass}`}>
                  <button
                    type="button"
                    className="pkmn-sprite-btn block"
                    onClick={attack}
                    aria-label={`${playerPokemon.name} — attack`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={playerPokemon.spriteUrl}
                      alt=""
                      className="pkmn-bob pixelated w-28 h-28 sm:w-36 sm:h-36 drop-shadow-[2px_3px_0_rgba(0,0,0,0.3)]"
                      style={{ "--bob-delay": "-1.2s" } as CSSProperties}
                    />
                  </button>
                </div>
                <div className="-mt-4 w-32 h-7 sm:w-40 sm:h-8">
                  <div className="pkmn-platform" />
                </div>
              </div>

              {projectile > 0 && <div key={`proj-${projectile}`} className="pkmn-projectile" />}

              {/* Player HUD — bottom-right */}
              <div className="player-hud absolute bottom-3 right-3 sm:bottom-4 sm:right-4 scale-[0.78] origin-bottom-right sm:scale-90">
                <BattleHud
                  pokemon={playerPokemon}
                  showHpNumbers
                  fillDelay={intro === "full" ? 2900 : 900}
                />
              </div>

              {flash > 0 && <div key={`flash-${flash}`} className="battle-flash" />}
            </div>
          </div>

          {/* Controls panel — dialog + colored menu (menu gets a touch more room) */}
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-9 gap-3">
            <div className="sm:col-span-4">
              <DialogBox
                key={`line-${lineKey}`}
                typewriter
                startDelay={line.delay ?? 0}
                showContinueArrow
                className="h-full"
              >
                {line.text}
              </DialogBox>
            </div>
            <div className="sm:col-span-5">
              <MenuBox options={menuOptions} enterDelay={intro === "full" ? 500 : 250} />
            </div>
          </div>

          <div
            className="pkmn-rise mt-3 flex flex-col sm:flex-row items-center justify-between gap-2"
            style={{ "--delay": "900ms" } as CSSProperties}
          >
            <ResumeButton />
            <p className="text-center sm:text-right text-[8px] sm:text-[9px] tracking-wider text-white/85">
              TIP: CLICK THE POKéMON · ARROW KEYS + ENTER WORK TOO
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
