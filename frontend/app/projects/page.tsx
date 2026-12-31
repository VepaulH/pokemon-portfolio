"use client";

import { CSSProperties, KeyboardEvent, useRef, useState } from "react";
import { PageFrame } from "../_components/PageFrame";
import { DialogBox } from "../_components/DialogBox";
import { PokeballIcon } from "../_components/MenuIcons";
import { EntryDetail, type Entry } from "../_components/EntryDetail";

const ACCENT = "var(--pkmn-proj)";
const ACCENT_DARK = "var(--pkmn-proj-dark)";

/**
 * PROJECTS — themed as a working POKéDEX. Pick an entry on the left and the
 * screen on the right scans it in. Each project has a "mascot" Pokémon
 * (PokeAPI sprite id) that loosely matches what it does.
 */

type Project = Entry & {
  no: string;
  name: string;
  /** PokeAPI sprite id for the entry's mascot. */
  sprite: number;
};

const projects: Project[] = [
  {
    no: "#001",
    name: "SLAY THE CHOIR",
    sprite: 39, // Jigglypuff — sings
    hook: "A voice-controlled roguelike where every card is a note you sing.",
    meta: ["HACKATHON PROJECT", "SEP 2026 — PRESENT", "4-PERSON TEAM"],
    overview:
      "Sight-reading is one of the hardest skills for musicians to practice, and the usual drills get boring fast. Slay the Choir turns it into a game: players climb an 18-floor spire and cast cards by singing the right notes into their mic. It runs as a mobile-first web app, with co-op and duel modes and a Gemini-powered training mode.",
    built: [
      "Real-time pitch detection that maps live mic input to target notes and turns accurate singing into combat actions.",
      "Training mode recording and playback, so players can hear their attempts against the target pitch.",
    ],
    results: [
      "95%+ pitch detection accuracy at under 150 ms latency.",
      "Playtested with 10–15 players; shipped as an installable PWA with CI/CD auto-deploys to Vercel.",
    ],
    stack: ["TypeScript", "Next.js 16", "React 19", "Zustand", "Pitchy", "Web Audio API", "MongoDB Atlas", "Gemini", "ElevenLabs", "Vercel"],
    links: [{ label: "GITHUB", href: "https://github.com/GridGxly/SlayTheChoir" }],
    // TODO: add { label: "PLAY IT", href: ... } once there's a public URL
  },
  {
    no: "#002",
    name: "GATESMITH",
    sprite: 681, // Aegislash — guards the gate; nothing gets past unverified
    hook: "Quantum circuit optimization where AI proposes and the engine decides.",
    meta: ["KNIGHT HACKS", "OCT 2026", "3-PERSON TEAM"],
    overview:
      "Quantum hardware time is expensive, and a Qiskit circuit can compile into far larger, noisier code than its source suggests. Gatesmith scores each circuit on a target device across 20 metrics, diagnoses where the cost comes from, and compares it against 119 public benchmark circuits. An improvement loop then lets AI models propose rewrites, but the engine decides: every proposal has to stay in scope, be proven equivalent, and score strictly better before it counts.",
    built: [
      "The \"AI proposes, engine decides\" loop, where circuit rewrites from 4 open-weight LLMs must pass exact equivalence checks before they're accepted.",
      "A Qiskit engine that scores circuits on 20 metrics against 119 benchmarks.",
      "Qiskit Aer built for AMD ROCm GPUs.",
      "The FastAPI backend, with a durable SQLite job queue on Docker, plus a GitHub App that posts Gemini code review comments on pull requests.",
      "CI/CD in GitHub Actions that deploys only commits passing nearly 1,000 tests.",
    ],
    results: [
      "Equivalence checks caught 102 of 104 invalid LLM rewrites before they could count.",
      "A deterministic optimization pass cut one benchmark's two-qubit gates by 17%.",
      "28-qubit simulation ran 6.7× faster on AMD GPUs than on CPU.",
    ],
    stack: ["Python", "Qiskit", "FastAPI", "SQLite", "Docker", "GitHub Actions", "AMD ROCm", "Gemini", "Hugging Face"],
    links: [
      { label: "GITHUB", href: "https://github.com/GatesmithKnightHacks/Gatesmith" },
      { label: "SITE", href: "https://gatesmith.work" },
    ],
  },
  {
    no: "#003",
    name: "SIGNALFORGE",
    sprite: 65, // Alakazam — foresight
    hook: "A multi-agent AI system that researches Kalshi prediction markets for you.",
    meta: ["UC BERKELEY AI HACKATHON", "JUN 2026"],
    overview:
      "Prediction markets like Kalshi cover everything from interest rates to sports to pop culture, and no single model handles all of them well. SignalForge routes each question to the agent best suited for it: an orchestration agent classifies the query as financial, sports or culture, then hands it to a specialized agent for targeted analysis.",
    built: [
      "The system architecture and integration, end to end.",
      "The orchestration agent and 2 of the 3 category agents with the Claude API, built independently.",
      "The React/Next.js interface.",
    ],
    results: ["Delivered the final demo to Fetch.ai stakeholders."],
    stack: ["Python", "Claude API", "Fetch.ai", "Browserbase", "Redis", "React", "Next.js"],
    links: [{ label: "GITHUB", href: "https://github.com/sewonm/BerkeleyAIHackathon2026" }],
  },
  {
    no: "#004",
    name: "OBI",
    sprite: 295, // Exploud — all about sound
    hook: "Search for sounds by describing them in plain words.",
    meta: ["JAN 2026 — APR 2026", "5-PERSON TEAM"],
    overview:
      "Finding the right audio sample usually means scrolling through folders of file names. OBI lets users search a sound library by describing what they want. It embeds audio and text into the same space with CLAP, so a text query can find matching sounds through a Qdrant vector search.",
    built: [
      "The Next.js/TypeScript frontend: auth flows, profile state management, and real-time search filters and parameter tuning backed by FastAPI endpoints.",
      "A curated 1,000+ sample audio dataset powering Qdrant vector search on CLAP embeddings.",
    ],
    results: [
      "Shipped a production-facing demo to 50+ users.",
      "Built collaboratively in a shared repo with Git branching, pull requests and code review.",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "Python", "CLAP", "Qdrant", "Supabase"],
    links: [{ label: "GITHUB", href: "https://github.com/team-obi/OBI" }],
  },
  {
    no: "#005",
    name: "GREENCART",
    sprite: 470, // Leafeon — green choices
    hook: "Grocery shopping that weighs health and sustainability, not just price.",
    meta: ["12-HOUR HACKATHON", "JUL 2026", "4-PERSON TEAM"],
    overview:
      "Comparing groceries across stores for nutrition and environmental impact takes more time than most shoppers have. GreenCart pulls product listings from major retailers, enriches each one with nutrition and sustainability data, and ranks them so shoppers can choose healthier, greener options at a glance.",
    built: [
      "A Python data pipeline aggregating 1,000+ product listings from Walmart, Target and Publix through SerpAPI and targeted web scraping.",
      "The Open Food Facts API integration that enriches every product, plus the structured JSON dataset behind the app. I owned dataset curation and API integration end to end.",
    ],
    results: [
      "Ranked 1,000+ products by Nutri-Score and Eco-Score.",
      "Shipped a working React demo in 12 hours.",
    ],
    stack: ["Python", "React", "SerpAPI", "Open Food Facts API"],
    // TODO: add { label: "GITHUB", href: ... }
  },
  {
    no: "#006",
    name: "TOUCHGRASS",
    sprite: 252, // Treecko — go outside
    hook: "Nature scavenger hunt powered by AI image recognition — go touch grass.",
    meta: ["KNIGHTHACKS VIII", "36 HOURS"],
    overview:
      "A scavenger hunt that gets people outside: players photograph real-world objects from a list, and Gemini's image recognition checks whether they found the right thing.",
    built: [
      "Led front-end development — home page, camera upload interface, leaderboard screen, and dropdown navigation.",
      "Display logic for Gemini API results that identify real-world objects from user photos and return match feedback in real time.",
    ],
    stack: ["React", "JavaScript", "Gemini API"],
    links: [{ label: "GITHUB", href: "https://github.com/Eddiewithaneye/touchgrass" }],
  },
];

const spriteUrl = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

export default function ProjectsPage() {
  const [selected, setSelected] = useState(0);
  const [scanKey, setScanKey] = useState(0);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const screenRef = useRef<HTMLDivElement>(null);
  const p = projects[selected];

  const select = (i: number, focus = false) => {
    const next = (i + projects.length) % projects.length;
    if (next === selected) return;
    setSelected(next);
    setScanKey((k) => k + 1);
    if (focus) itemRefs.current[next]?.focus();
  };

  const onListKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") select(selected + 1, true);
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") select(selected - 1, true);
    else return;
    e.preventDefault();
  };

  const onPick = (i: number) => {
    select(i);
    // On narrow screens the detail sits below the list — bring it into view.
    if (window.matchMedia("(max-width: 767px)").matches) {
      screenRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <PageFrame
      title="PROJECTS"
      subtitle="POKéDEX OF THINGS I'VE BUILT"
      accent={ACCENT}
      accentDark={ACCENT_DARK}
      titleIcon={<PokeballIcon className="w-6 h-6" />}
    >
      <DialogBox typewriter startDelay={500} speed={22}>
        {projects.length} entries registered. Pick one to scan it!
      </DialogBox>

      <div className="pkmn-dex">
        {/* Device top — lens + status LEDs */}
        <div className="flex items-center gap-3 mb-3">
          <span key={`lens-${scanKey}`} className={`pkmn-dex-lens ${scanKey ? "is-scanning" : ""}`} />
          <span className="pkmn-dex-led" style={{ background: "#ff6b6b" }} />
          <span className="pkmn-dex-led" style={{ background: "#ffd93d" }} />
          <span className="pkmn-dex-led" style={{ background: "#6bd96b" }} />
          <span className="ml-auto text-[9px] sm:text-[10px] tracking-widest text-white/90">
            ENTRY {selected + 1}/{projects.length}
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-[250px_1fr]">
          {/* Entry list */}
          <div
            role="listbox"
            aria-label="Projects"
            className="pkmn-box p-2 pl-5 flex md:flex-col gap-1 overflow-x-auto md:overflow-visible self-start"
            onKeyDown={onListKey}
          >
            {projects.map((proj, i) => (
              <button
                key={proj.no}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                role="option"
                aria-selected={i === selected}
                tabIndex={i === selected ? 0 : -1}
                onClick={() => onPick(i)}
                className="pkmn-dex-item pkmn-hop-on-hover shrink-0 md:shrink"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={spriteUrl(proj.sprite)} alt="" className="pixelated w-10 h-10 -my-1 shrink-0" />
                <span className="flex flex-col gap-1 min-w-0">
                  <span className="text-[8px] text-pkmn-text-muted">{proj.no}</span>
                  <span className="text-[10px] tracking-wider whitespace-nowrap">{proj.name}</span>
                </span>
              </button>
            ))}
          </div>

          {/* Detail screen */}
          <div ref={screenRef} className="pkmn-box pkmn-dex-screen scroll-mt-4">
            {scanKey > 0 && <div key={`sweep-${scanKey}`} className="pkmn-dex-screen-sweep" />}
            <div
              key={`entry-${selected}`}
              className="px-5 py-5 flex flex-col gap-4 pkmn-stagger"
              style={{ "--stagger-base": "60ms" } as CSSProperties}
            >
              <header className="flex items-start gap-4">
                <div
                  className="shrink-0 w-20 h-20 rounded-lg border-2 border-pkmn-box-border flex items-center justify-center"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 60%, #ffffff 0%, #e6f4ff 55%, #b9dcf5 100%)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={spriteUrl(p.sprite)} alt="" className="pixelated w-20 h-20 pkmn-bob" />
                </div>
                <div className="min-w-0 flex flex-col gap-2">
                  <h2 className="text-[13px] sm:text-[16px] tracking-wider leading-snug">
                    <span className="text-pkmn-text-muted mr-2">{p.no}</span>
                    {p.name}
                  </h2>
                  <p className="pkmn-prose italic text-pkmn-text-muted !leading-snug">{p.hook}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.meta.map((m) => (
                      <span
                        key={m}
                        className="pkmn-tag"
                        style={{ "--tag-bg": ACCENT, "--tag-fg": "white" } as CSSProperties}
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </header>

              <EntryDetail entry={p} accent={ACCENT} accentDark={ACCENT_DARK} />

              <div className="flex justify-between gap-2 pt-1">
                <button
                  className="pkmn-btn text-[9px] tracking-wider"
                  onClick={() => select(selected - 1)}
                >
                  ◀ PREV
                </button>
                <button
                  className="pkmn-btn text-[9px] tracking-wider"
                  onClick={() => select(selected + 1)}
                >
                  NEXT ▶
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageFrame>
  );
}
