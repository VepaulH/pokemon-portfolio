"use client";

import { CSSProperties, useState } from "react";
import { CardModal } from "../../_components/CardModal";
import { PageFrame } from "../../_components/PageFrame";
import { PokedexIcon } from "../../_components/MenuIcons";
import { Bullets } from "../../_components/EntryDetail";

const ACCENT = "var(--pkmn-accent-red)";
const ACCENT_DARK = "#8b0000";

const games = [
  { title: "POKÉMON ALPHA SAPPHIRE", gen: "GEN III REMAKE", sprite: "382" },
  { title: "POKÉMON X", gen: "GEN VI", sprite: "716" },
  { title: "POKÉMON SUN", gen: "GEN VII", sprite: "791" },
  { title: "POKÉMON ULTRA MOON", gen: "GEN VII", sprite: "800" },
  { title: "SUPER MYSTERY DUNGEON", gen: "SPIN-OFF", sprite: "448" },
];

export default function PokemonPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      {showModal && (
        <CardModal
          image="/Lucario_Pages.jpg"
          message="LUCARIO COLLECTION:"
          large
          onClose={() => setShowModal(false)}
        />
      )}
      <PageFrame
        title="POKéDEX"
        subtitle="TRAINER'S COLLECTION & GAME HISTORY"
        accent={ACCENT}
        accentDark={ACCENT_DARK}
        titleIcon={<PokedexIcon className="w-6 h-6" />}
        backHref="/about"
      >
        {/* Collection card */}
        <article className="pkmn-box pkmn-card flex flex-col gap-3" style={{ "--accent": ACCENT } as CSSProperties}>
          <header className="flex items-center gap-3 mt-1">
            <span className="pkmn-tile text-xl">✦</span>
            <div>
              <h2 className="text-[12px] sm:text-[14px] tracking-wider">THE COLLECTION</h2>
              <p className="text-[10px] text-pkmn-text-muted mt-1">Estimated value: ~$1,500</p>
            </div>
          </header>
          <Bullets
            color={ACCENT_DARK}
            items={[
              "Collection valued at approximately $1,500 - built over years of hunting and trading",
              "Dedicated Lucario page:",
              "If you could not tell, I like Lucario.",
            ]}
          />
          {/* Lucario card easter egg */}
          <button
            className="group mt-2 w-full h-40 rounded flex flex-col items-center justify-center gap-2 text-[10px] text-pkmn-text-muted cursor-pointer transition-colors hover:bg-[#ffe9b8]"
            style={{ background: "var(--pkmn-box-inner)", border: `2px dashed ${ACCENT_DARK}` }}
            onClick={() => setShowModal(true)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/448.png"
              alt="Lucario"
              className="pkmn-mystery pixelated w-16 h-16 opacity-40 brightness-0 transition-all duration-500 group-hover:opacity-100 group-hover:brightness-100 group-hover:scale-110"
            />
            <span>??? CLICK TO REVEAL ???</span>
          </button>
        </article>

        {/* Games played */}
        <article className="pkmn-box pkmn-card flex flex-col gap-3" style={{ "--accent": ACCENT } as CSSProperties}>
          <h2 className="text-[12px] sm:text-[14px] tracking-wider mt-1">
            <span style={{ color: ACCENT_DARK }}>▶</span> GAMES PLAYED — 3DS ERA
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pkmn-stagger" style={{ "--stagger-base": "400ms" } as CSSProperties}>
            {games.map((g) => (
              <div
                key={g.title}
                className="pkmn-hop-on-hover flex flex-col items-center gap-1.5 text-center rounded-md p-2 transition-colors hover:bg-black/5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${g.sprite}.png`}
                  alt=""
                  className="pixelated w-16 h-16"
                />
                <span className="text-[9px] sm:text-[10px] tracking-wide leading-snug">{g.title}</span>
                <span className="pkmn-tag !text-[8px]" style={{ "--tag-bg": ACCENT, "--tag-fg": "white" } as CSSProperties}>
                  {g.gen}
                </span>
              </div>
            ))}
          </div>
        </article>
      </PageFrame>
    </>
  );
}
