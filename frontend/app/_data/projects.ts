import type { Entry } from "../_components/EntryDetail";

/**
 * PROJECTS data — Pokédex entries. Each project has a "mascot" Pokémon
 * (PokeAPI sprite id) that loosely matches what it does. Rendered by
 * /projects and cross-linked from /skills via `stack`.
 */

export type Project = Entry & {
  /** URL-safe id — used for deep links like /projects#gatesmith. */
  id: string;
  no: string;
  name: string;
  /** PokeAPI sprite id for the entry's mascot. */
  sprite: number;
};

export const projects: Project[] = [
  {
    id: "slay-the-choir",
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
    id: "gatesmith",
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
    id: "signalforge",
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
    id: "obi",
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
    id: "greencart",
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
    id: "touchgrass",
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

export const spriteUrl = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
