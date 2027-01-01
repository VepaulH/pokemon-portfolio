import type { Entry } from "../_components/EntryDetail";

/**
 * EXPERIENCE data — one entry per role, newest first. Rendered by
 * /experience (route map + list) and cross-linked from /skills via `stack`.
 */

export type Experience = Entry & {
  /** URL-safe id — used for deep links like /experience#bny-swe. */
  id: string;
  role: string;
  org: string;
  location: string;
  dateRange: string;
  /** Still in this role — gets a pulsing badge. */
  current?: boolean;
  /** Badge color, like the different gym badges. */
  badgeColor: string;
  logoInitial?: string; // letter shown on the org tile
};

export const experiences: Experience[] = [
  {
    id: "bny-infra",
    role: "INFRASTRUCTURE ENGINEER INTERN",
    org: "BNY",
    location: "ORLANDO, FL",
    dateRange: "AUG 2026 — NOV 2026",
    badgeColor: "#f6b800",
    logoInitial: "B",
    hook: "Network design for a highly available 3-tier Azure architecture, written in Terraform.",
    meta: ["TEAM LEAD", "5-MEMBER TEAM", "SEMESTER-LONG PROJECT"],
    overview:
      "I returned to BNY for a second internship, this time on the infrastructure side, and was selected as my team's lead. Over the semester, our 5-member team built a highly available 3-tier Azure architecture (web, application and data tiers) for an internal banking application, and I led its network design as infrastructure as code in Terraform.",
    built: [
      "Network design for the 3-tier Azure architecture, written as infrastructure as code in Terraform.",
      "Two Azure VNets isolating the app and database tiers, with a private DNS zone limiting access to authorized IPs.",
      "Prometheus and Grafana monitoring across 4 services, with email alerts on detected incidents.",
      "Led task planning as team lead and presented our mid-term progress on scope and architecture to engineering stakeholders.",
    ],
    stack: ["Azure", "VNets", "Private DNS", "Terraform", "Prometheus", "Grafana"],
  },
  {
    id: "servicenow",
    role: "EXTERN",
    org: "SERVICENOW",
    location: "REMOTE",
    dateRange: "JUN 2026 — JUL 2026",
    badgeColor: "#62d26f",
    logoInitial: "S",
    hook: "Hands-on exposure to enterprise development and infrastructure ecosystems.",
    meta: [],
    overview:
      "Selected for a ServiceNow externship providing exposure to modern development and infrastructure ecosystems.",
    builtLabel: "WHAT I DID",
    built: [
      "Developed proficiency in enterprise technology tools, platform workflows, and industry best practices through hands-on learning.",
    ],
    stack: [],
  },
  {
    id: "bny-swe",
    role: "SOFTWARE ENGINEER INTERN",
    org: "BNY",
    location: "ORLANDO, FL",
    dateRange: "JAN 2026 — APR 2026",
    badgeColor: "#e23b3b",
    logoInitial: "B",
    hook: "An AI incident-response team that finds faults, proposes fixes, and digs for root causes.",
    meta: ["4-PERSON AGILE TEAM"],
    overview:
      "When a service misbehaves, engineers lose time jumping between monitoring tools to find out why. Our team built a system that detects anomalies in real time and hands them to AI agents that suggest fixes and trace root causes. I owned fault detection and agent design end to end for the 4-agent system.",
    built: [
      "Anomaly detection: an Isolation Forest (300+ trees) trained on 4,000+ telemetry points from AppDynamics, Grafana and Prometheus, flagging latency and Docker faults across 4 services in real time and triggering the response pipeline.",
      "A two-stage agent system: a first agent packages AppDynamics data to propose targeted fixes; if that fails, a 3-agent system uses Prometheus context and Git history to surface root causes and alternatives.",
      "A Google Gemini fallback that queries incident context from PostgreSQL.",
      "A React and Grafana dashboard showing time-series telemetry across all 4 services.",
    ],
    results: [
      "Resolved 500+ injected faults across fault-injection tests.",
      "Presented the final demo and system design to 40+ BNY employees and fielded live questions on architecture tradeoffs.",
    ],
    stack: ["Python", "scikit-learn", "React", "AppDynamics", "Grafana", "Prometheus", "Docker", "Google Gemini", "PostgreSQL", "Git", "Jira", "Agile"],
  },
  {
    id: "metil",
    role: "SOFTWARE ENGINEER INTERN",
    org: "METIL @ UCF — LAB SAFETY DIGITAL TWIN",
    location: "ORLANDO, FL",
    dateRange: "DEC 2025 — JAN 2026",
    badgeColor: "#2f7fe6",
    logoInitial: "U",
    hook: "Predicting glovebox safety risks before they happen.",
    meta: ["MIXED EMERGING TECHNOLOGY INTEGRATION LAB"],
    overview:
      "Glovebox labs depend on stable conditions, and problems are easier to prevent than to clean up. I built a digital twin that simulates the system's telemetry and flags sustained anomalies that signal short-term risk. I documented the system in a technical report approved by the program director.",
    built: [
      "A Python digital twin simulating 3,600+ timesteps of glovebox telemetry.",
      "A feature selection process using regression analysis and variance inflation factor (VIF), reducing 8+ system variables to a statistically validated set.",
      "A logistic regression classifier that predicts whether the space is safe.",
      "Temporal persistence on the Isolation Forest, so it flags only sustained anomalies rather than one-off spikes.",
    ],
    results: ["0.9 ROC-AUC predicting whether the space was safe."],
    stack: ["Python", "scikit-learn", "Pandas", "NumPy", "Matplotlib"],
  },
  {
    id: "topotuner",
    role: "UNDERGRADUATE RESEARCH ASSISTANT",
    org: "UCF INSTITUTE OF AI — TOPOTUNER",
    location: "ORLANDO, FL",
    dateRange: "MAR 2025 — JUN 2026",
    badgeColor: "#a55dd8",
    logoInitial: "U",
    hook: "Using topology to decide which parts of an LLM are worth training.",
    meta: ["ON ARXIV", "UNDER REVIEW AT ICLR 2027"],
    overview:
      "Full fine-tuning updates every weight in a large language model, which is expensive. LoRA cuts the cost but doesn't say which parts of the model actually need to change. TopoTuner treats each attention projection matrix as a point cloud and tracks how its topological shape changes during fine-tuning, measured with persistent homology and Wasserstein distances. It learns which matrices to freeze, and that freezing profile transfers to new datasets.",
    builtLabel: "WHAT I DID",
    built: [
      "Co-authored the paper, contributing dataset curation, model evaluations and visualizations.",
      "Ran 100+ fine-tuning experiments on LLaMA, Mistral and Qwen in PyTorch on UCF's SLURM cluster, writing Python tooling to measure weight change across 15+ freezing configurations.",
      "Delivered multiple 45–50 minute presentations on deep learning research papers to the lab.",
    ],
    results: [
      "Competitive with full fine-tuning while training only 1–2% of parameters.",
      "Outperforms LoRA in 7 of 9 model-dataset settings across LLaMA-3.1-8B, Mistral-7B-v0.3 and Qwen3-8B-Base.",
      "Cuts training time by 20.4% versus full fine-tuning and 5.5% versus LoRA on average.",
    ],
    stack: ["Python", "PyTorch", "SLURM", "LLaMA-3.1-8B", "Mistral-7B", "Qwen3-8B"],
    links: [{ label: "PAPER ON ARXIV", href: "https://arxiv.org/abs/2607.16637" }],
  },
  {
    id: "honors-ambassador",
    role: "HONORS ORIENTATION AMBASSADOR",
    org: "UCF BURNETT HONORS COLLEGE",
    location: "ORLANDO, FL",
    dateRange: "APR 2025 — JUL 2026",
    badgeColor: "#e8749a",
    logoInitial: "U",
    hook: "Mentoring incoming Honors CS freshmen.",
    meta: ["15 MENTEES"],
    overview:
      "Served as a mentor for 15 incoming freshmen in the Honors program majoring in Computer Science.",
    builtLabel: "WHAT I DID",
    built: [
      "Met individually with each student through June to advise on courses, the honors curriculum, and answer questions about navigating UCF.",
    ],
    stack: [],
  },
];
