"use client";

import { CSSProperties, useState } from "react";
import { PageFrame } from "../_components/PageFrame";
import { BadgeIcon } from "../_components/MenuIcons";
import { OrgLogo } from "../_components/OrgLogo";
import { EntryDetail, type Entry } from "../_components/EntryDetail";

const ACCENT = "var(--pkmn-exp)";
const ACCENT_DARK = "var(--pkmn-exp-dark)";

/**
 * EXPERIENCE — a trail of GYM BADGES, one per role. Each badge sits on a
 * timeline; click a card to expand the full write-up. Edit `experiences` below.
 */

type Experience = Entry & {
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

const experiences: Experience[] = [
  {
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

export default function ExperiencePage() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const allOpen = open.size === experiences.length;

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <PageFrame
      title="EXPERIENCE"
      subtitle="GYM BADGES EARNED ALONG THE WAY"
      accent={ACCENT}
      accentDark={ACCENT_DARK}
      titleIcon={<BadgeIcon className="w-6 h-6" />}
    >
      {/* Badge case — every badge at a glance */}
      <div className="pkmn-box px-4 py-3 flex flex-wrap items-center gap-3">
        <span className="text-[10px] tracking-widest">BADGES</span>
        <div className="flex flex-wrap gap-2">
          {experiences.map((exp, i) => (
            <button
              key={i}
              onClick={() => {
                setOpen((prev) => new Set(prev).add(i));
                document.getElementById(`exp-${i}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              title={`${exp.role} — ${exp.org}`}
              className="pkmn-spin-in w-7 h-7 rounded-full border-2 border-pkmn-box-border flex items-center justify-center hover:scale-125 transition-transform"
              style={{ background: exp.badgeColor, "--delay": `${400 + i * 90}ms` } as CSSProperties}
            >
              <BadgeIcon className="w-4 h-4 text-white" />
            </button>
          ))}
        </div>
        <button
          className="pkmn-btn ml-auto text-[9px] tracking-wider"
          onClick={() =>
            setOpen(allOpen ? new Set() : new Set(experiences.map((_, i) => i)))
          }
        >
          {allOpen ? "COLLAPSE ALL" : "EXPAND ALL"}
        </button>
      </div>

      <ol className="pkmn-timeline flex flex-col gap-4 pkmn-stagger" style={{ "--stagger-base": "250ms" } as CSSProperties}>
        {experiences.map((exp, i) => {
          const isOpen = open.has(i);
          return (
            <li key={i} id={`exp-${i}`} className={`group flex gap-3 sm:gap-4 scroll-mt-6 ${isOpen ? "is-open" : ""}`}>
              <div
                className={`pkmn-badge mt-3 ${exp.current ? "is-current" : ""}`}
                style={{ "--accent": exp.badgeColor } as CSSProperties}
              >
                <BadgeIcon className="w-6 h-6 text-white" />
              </div>

              <article
                className="pkmn-box pkmn-card flex-1 min-w-0 !p-0"
                style={{ "--accent": exp.badgeColor } as CSSProperties}
              >
                <button
                  className="w-full text-left px-5 pt-5 pb-4 flex flex-col gap-2 cursor-pointer"
                  aria-expanded={isOpen}
                  aria-controls={`exp-body-${i}`}
                  onClick={() => toggle(i)}
                >
                  <div className="flex items-start gap-3 w-full">
                    <OrgLogo initial={exp.logoInitial} accent={ACCENT_DARK} />
                    <div className="min-w-0 flex-1">
                      <h2 className="text-[11px] sm:text-[13px] tracking-wider leading-snug">
                        {exp.role}
                      </h2>
                      <p className="mt-1 text-[9px] sm:text-[10px] text-pkmn-text-muted leading-snug">
                        {exp.org} · {exp.location}
                      </p>
                    </div>
                    <span
                      className="pkmn-chevron text-[12px] mt-1 shrink-0"
                      style={{ color: ACCENT_DARK }}
                      aria-hidden
                    >
                      ▶
                    </span>
                  </div>
                  <p className="pkmn-prose text-pkmn-text-muted italic">{exp.hook}</p>
                  <div className="flex flex-wrap gap-1.5">
                    <span
                      className="pkmn-tag"
                      style={{ "--tag-bg": ACCENT, "--tag-fg": "#3a2200" } as CSSProperties}
                    >
                      {exp.dateRange}
                    </span>
                    {exp.current && (
                      <span className="pkmn-tag" style={{ "--tag-bg": "#58d868" } as CSSProperties}>
                        ● NOW
                      </span>
                    )}
                    {exp.meta.map((m) => (
                      <span key={m} className="pkmn-tag">
                        {m}
                      </span>
                    ))}
                  </div>
                </button>

                <div id={`exp-body-${i}`} className={`pkmn-collapse ${isOpen ? "is-open" : ""}`}>
                  <div>
                    <div className="mx-5 pb-5 pt-4 border-t-2 border-dashed border-black/15">
                      <EntryDetail entry={exp} accent={ACCENT} accentDark={ACCENT_DARK} />
                    </div>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </PageFrame>
  );
}
