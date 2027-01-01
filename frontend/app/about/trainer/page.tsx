import { CSSProperties } from "react";
import { PageFrame } from "../../_components/PageFrame";
import { TrainerCardIcon, PersonIcon } from "../../_components/MenuIcons";
import { RESUME_URL } from "../../_components/resume";
import { HoloTilt } from "../../_components/HoloTilt";

const ACCENT = "var(--pkmn-about)";
const ACCENT_DARK = "var(--pkmn-about-dark)";

const trainer = {
  name: "VEPAUL HARIPRASHAD",
  title: "SOFTWARE · INFRA · ML ENGINEER",
  hometown: "ORLANDO, FL",
  age: "20",
  startedJourney: "2024",
  favoriteType: "DRAGON",
  contact: {
    email: "vehcollege@gmail.com",
    github: "github.com/VepaulH",
    linkedin: "linkedin.com/in/vepaulh",
  },
};

const bio = [
  "I'm a Computer Science and Data Science student in the Burnett Honors College at the University of Central Florida (Class of 2028, GPA 3.89). I like building systems that are reliable, observable, and smart enough to catch problems before people do — from cloud infrastructure and AI incident response to LLM fine-tuning research.",
  "This fall I returned to BNY as an Infrastructure Engineer Intern, leading network design for a 3-tier Azure architecture, after a spring there building an AI incident-response system. My research on topology-guided LLM fine-tuning (TopoTuner) is on arXiv and under review at ICLR 2027, and I'm President of the American Statistical Association chapter at UCF.",
  "Outside of tech, I play tenor sax in UCF's Video Game Music Ensemble, rock climb, and am learning Japanese.",
  "I'm looking for software, infrastructure and ML roles where I can keep building useful products and learning from people who've been doing this longer than I have. If you're working on something interesting in tech, data, or the student founder space, let's connect.",
];

const education = {
  school: "UNIVERSITY OF CENTRAL FLORIDA — BURNETT HONORS COLLEGE",
  degree: "B.S. Computer Science and Data Science",
  dates: "AUG 2024 — MAY 2028",
  gpa: "GPA 3.89/4.0",
  coursework: [
    "Data Structures and Algorithms",
    "Object-Oriented Programming",
    "Systems Software",
    "Computer Logic and Organization",
    "Artificial Intelligence",
    "Big Data Analytics",
    "Statistics I–III",
    "Data Visualization",
  ],
  honors: ["President's List", "Dean's List", "Bright Futures Scholar", "UCF Merit Scholarship"],
};

export default function TrainerPage() {
  return (
    <PageFrame
      title="TRAINER CARD"
      subtitle="PROFESSOR OAK'S INTRODUCTION"
      accent={ACCENT}
      accentDark={ACCENT_DARK}
      titleIcon={<TrainerCardIcon className="w-6 h-6" />}
      backHref="/about"
    >
      <div className="grid gap-4 md:grid-cols-3 pkmn-stagger">
        <HoloTilt className="md:col-span-1" max={6}>
          <aside
            className="pkmn-box pkmn-card h-full flex flex-col gap-3"
            style={{ "--accent": ACCENT } as CSSProperties}
          >
            <div className="flex items-center gap-2 mt-1">
              <span className="pkmn-tile !w-8 !h-8">
                <TrainerCardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-[12px] tracking-wider">TRAINER CARD</h2>
            </div>
            <div
              className="pkmn-holo aspect-square w-full max-w-[180px] mx-auto bg-pkmn-box-inner rounded flex items-center justify-center"
              style={{ border: `3px solid ${ACCENT_DARK}` }}
            >
              <PersonIcon className="w-16 h-16 opacity-20" />
            </div>
            <dl className="text-[10px] space-y-2">
              <Row label="NAME" value={trainer.name} />
              <Row label="TITLE" value={trainer.title} />
              <Row label="FROM" value={trainer.hometown} />
              <Row label="AGE" value={trainer.age} />
              <Row label="JOURNEY" value={trainer.startedJourney} />
              <Row label="CLASS" value="UCF '28" />
              <Row label="FAV TYPE" value={trainer.favoriteType} />
            </dl>
            <dl className="mt-1 pt-3 space-y-2 text-[10px]" style={{ borderTop: `2px solid ${ACCENT}` }}>
              <Row label="EMAIL" value={trainer.contact.email} href={`mailto:${trainer.contact.email}`} />
              <Row label="GITHUB" value={trainer.contact.github} href={`https://${trainer.contact.github}`} />
              <Row label="LINKED" value={trainer.contact.linkedin} href={`https://${trainer.contact.linkedin}`} />
              <Row label="RESUME" value="VIEW PDF" href={RESUME_URL} />
            </dl>
          </aside>
        </HoloTilt>

        <article
          className="pkmn-box pkmn-card md:col-span-2 space-y-3"
          style={{ "--accent": ACCENT } as CSSProperties}
        >
          <h2 className="text-[12px] sm:text-[14px] tracking-wider mt-1">
            <span style={{ color: ACCENT_DARK }}>▶</span> MY STORY
          </h2>
          {bio.map((p, i) => (
            <p key={i} className="pkmn-prose">
              {p}
            </p>
          ))}
        </article>

        <article
          className="pkmn-box pkmn-card md:col-span-3 flex flex-col gap-3"
          style={{ "--accent": ACCENT } as CSSProperties}
        >
          <header className="flex flex-wrap items-start gap-3 mt-1">
            <span className="pkmn-tile text-xl">🎓</span>
            <div className="min-w-0 flex-1">
              <h2 className="text-[11px] sm:text-[13px] tracking-wider leading-snug">{education.school}</h2>
              <p className="pkmn-prose mt-1">{education.degree}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <span className="pkmn-tag" style={{ "--tag-bg": ACCENT, "--tag-fg": "white" } as CSSProperties}>
                {education.dates}
              </span>
              <span className="pkmn-tag">{education.gpa}</span>
            </div>
          </header>
          <div className="grid gap-3 md:grid-cols-2">
            <TagGroup label="RELEVANT COURSEWORK" items={education.coursework} />
            <TagGroup label="HONORS" items={education.honors} />
          </div>
        </article>
      </div>
    </PageFrame>
  );
}

function TagGroup({ label, items }: { label: string; items: string[] }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-[10px] tracking-widest">
        <span style={{ color: ACCENT_DARK }}>▶</span> {label}
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <span key={item} className="pkmn-tag">
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

function Row({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="flex justify-between gap-2">
      <dt className="text-pkmn-text-muted shrink-0">{label}</dt>
      <dd className="text-right break-words min-w-0">
        {href ? (
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="underline decoration-2 underline-offset-2 hover:text-pkmn-about-dark"
            style={{ textDecorationColor: ACCENT }}
          >
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}
