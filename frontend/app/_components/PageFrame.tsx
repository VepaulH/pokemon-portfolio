import { CSSProperties, ReactNode } from "react";
import { HoennScene } from "./HoennScene";
import { BackArrowIcon } from "./MenuIcons";
import { ResumeButton } from "./ResumeButton";
import { TransitionLink } from "./Transition";

type Props = {
  /** Header title shown in the top dialog strip (e.g. "EXPERIENCE"). */
  title: string;
  /** Optional flavor text shown under the title. */
  subtitle?: string;
  /** Accent color used for the section stripe + title icon. */
  accent: string;
  /** Darker shade of accent — used on the BACK button bottom shadow. */
  accentDark: string;
  /** Optional icon shown next to the title (typically the same as the home menu icon). */
  titleIcon?: ReactNode;
  /** Dim factor for the Hoenn backdrop (0-1). Default 0.45 keeps content legible. */
  bgDim?: number;
  /** Where the BACK button links. Defaults to "/". */
  backHref?: string;
  children: ReactNode;
};

/**
 * Shared frame for sub-pages — Hoenn scene behind, a colored top stripe, the
 * section title card on the left, and persistent RESUME + BACK buttons on the right.
 * Direct children rise in one after another.
 */
export function PageFrame({
  title,
  subtitle,
  accent,
  accentDark,
  titleIcon,
  bgDim = 0.45,
  backHref = "/",
  children,
}: Props) {
  return (
    <>
      <HoennScene dim={bgDim} blur={3} />

      <div className="flex-1 flex flex-col">
        <div
          className="mx-auto w-full max-w-5xl flex-1 flex flex-col px-4 sm:px-8 py-6 gap-4"
          style={{ "--accent": accent } as CSSProperties}
        >
          {/* Top bar — title card + back button */}
          <div className="flex items-stretch gap-3 pkmn-slide-down">
            <div className="pkmn-box flex-1 px-5 py-3 relative overflow-hidden">
              <div
                className="pkmn-draw-x absolute top-0 left-0 right-0 h-1.5"
                style={{ background: accent, "--delay": "200ms" } as CSSProperties}
              />
              <div className="flex items-center gap-3 mt-1">
                {titleIcon && (
                  <span className="pkmn-tile pkmn-spin-in" style={{ "--delay": "150ms" } as CSSProperties}>
                    {titleIcon}
                  </span>
                )}
                <div>
                  <h1 className="text-[14px] sm:text-[18px] tracking-widest">{title}</h1>
                  {subtitle && (
                    <div
                      className="pkmn-rise mt-1 text-[10px] sm:text-[11px] text-pkmn-text-muted"
                      style={{ "--delay": "300ms" } as CSSProperties}
                    >
                      {subtitle}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Side by side on desktop; stacked + icon-only on phones so the title keeps its room */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <ResumeButton variant="header" className="flex-1 justify-center" />

              <TransitionLink
                href={backHref}
                accent={accent}
                aria-label="Back"
                className="pkmn-btn group flex-1 justify-center text-[11px] sm:text-[12px] tracking-wider"
                style={
                  {
                    "--btn-bg": accent,
                    "--btn-dark": accentDark,
                    "--btn-fg": "#ffffff",
                  } as CSSProperties
                }
              >
                <span
                  className="pkmn-btn-icon transition-transform group-hover:-translate-x-0.5"
                  style={{ color: accentDark }}
                >
                  <BackArrowIcon className="w-4 h-4" />
                </span>
                <span className="hidden sm:inline">BACK</span>
              </TransitionLink>
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-4 pkmn-stagger">{children}</div>
        </div>
      </div>
    </>
  );
}
