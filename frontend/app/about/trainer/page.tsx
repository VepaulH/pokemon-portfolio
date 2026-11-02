import { CSSProperties } from "react";
import { PageFrame } from "../../_components/PageFrame";
import { TrainerCardIcon, PersonIcon } from "../../_components/MenuIcons";
import { RESUME_URL } from "../../_components/resume";

const ACCENT = "var(--pkmn-about)";
const ACCENT_DARK = "var(--pkmn-about-dark)";

const trainer = {
  name: "VEPAUL HARIPRASHAD",
  title: "SWE · RESEARCHER · ASA PRESIDENT",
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
  "I'm a CS + Data Science student at UCF's Burnett Honors College (GPA: 3.89). Right now I'm serving as President of the American Statistical Association chapter at UCF — a role that keeps me equally close to code and to people.",
  "This fall I'm back at BNY as an Infrastructure Engineer Intern, leading our intern team, and my research on topology-guided LLM fine-tuning (TopoTuner) is under review at ICLR 2027. My work spans multi-agent systems, anomaly detection, and LLM weight analysis — I'm drawn to problems where the engineering decisions actually matter.",
  "I'm looking for SWE or Data Science roles where I can keep building useful products and learning from people who've been doing this longer than I have. If you're working on something interesting in tech, data, or the student founder space, let's connect.",
];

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
        <aside
          className="pkmn-box pkmn-card md:col-span-1 flex flex-col gap-3"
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
            <Row label="FAV TYPE" value={trainer.favoriteType} />
          </dl>
          <dl className="mt-1 pt-3 space-y-2 text-[10px]" style={{ borderTop: `2px solid ${ACCENT}` }}>
            <Row label="EMAIL" value={trainer.contact.email} href={`mailto:${trainer.contact.email}`} />
            <Row label="GITHUB" value={trainer.contact.github} href={`https://${trainer.contact.github}`} />
            <Row label="LINKED" value={trainer.contact.linkedin} href={`https://${trainer.contact.linkedin}`} />
            <Row label="RESUME" value="VIEW PDF" href={RESUME_URL} />
          </dl>
        </aside>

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
      </div>
    </PageFrame>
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
