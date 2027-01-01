"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ComponentProps,
  CSSProperties,
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

/**
 * Gen 3 "wild battle" page transition. Clicking a TransitionLink slides black
 * bars across the screen with a spinning Poké Ball, navigates while covered,
 * then slides the bars away once the new route has rendered.
 */

type Phase = "idle" | "cover" | "hold" | "reveal";
type Navigate = (href: string, accent?: string) => void;

const COVER_MS = 520;
const MIN_HOLD_MS = 180;
const REVEAL_MS = 650;
const STUCK_FALLBACK_MS = 4000;
const BAR_COUNT = 8;

const TransitionContext = createContext<Navigate | null>(null);

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const [accent, setAccent] = useState("var(--pkmn-proj)");
  const target = useRef<string | null>(null);
  const heldAt = useRef(0);

  const navigate = useCallback<Navigate>(
    (href, color) => {
      if (phase !== "idle") return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Compare paths only — links like /projects#gatesmith land on /projects.
      const path = href.split(/[?#]/)[0] || "/";
      if (reduceMotion || path === pathname) {
        router.push(href);
        return;
      }
      target.current = path;
      setAccent(color ?? "var(--pkmn-proj)");
      setPhase("cover");
      window.setTimeout(() => {
        heldAt.current = performance.now();
        setPhase("hold");
        router.push(href);
      }, COVER_MS);
    },
    [phase, pathname, router],
  );

  // Once the destination route is committed, wait a beat then reveal it.
  useEffect(() => {
    if (phase !== "hold") return;
    const arrived = pathname === target.current;
    const wait = arrived
      ? Math.max(0, MIN_HOLD_MS - (performance.now() - heldAt.current))
      : STUCK_FALLBACK_MS;
    const t = window.setTimeout(() => setPhase("reveal"), wait);
    return () => window.clearTimeout(t);
  }, [phase, pathname]);

  useEffect(() => {
    if (phase !== "reveal") return;
    const t = window.setTimeout(() => {
      target.current = null;
      setPhase("idle");
    }, REVEAL_MS);
    return () => window.clearTimeout(t);
  }, [phase]);

  return (
    <TransitionContext.Provider value={navigate}>
      {children}
      <div
        className="pkmn-wipe"
        data-phase={phase}
        aria-hidden
        style={{ "--wipe-accent": accent } as CSSProperties}
      >
        {Array.from({ length: BAR_COUNT }, (_, i) => (
          <div key={i} className="pkmn-wipe-bar" style={{ "--i": i } as CSSProperties} />
        ))}
        <svg viewBox="0 0 24 24" className="pkmn-wipe-ball">
          <circle cx="12" cy="12" r="10.5" fill="white" stroke="#16161f" strokeWidth="1.5" />
          <path d="M1.5 12 a10.5 10.5 0 0 1 21 0 Z" fill={accent} stroke="#16161f" strokeWidth="1.5" />
          <rect x="1.5" y="11" width="21" height="2" fill="#16161f" />
          <circle cx="12" cy="12" r="3.2" fill="white" stroke="#16161f" strokeWidth="1.5" />
        </svg>
      </div>
    </TransitionContext.Provider>
  );
}

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & {
  href: string;
  /** Color of the wipe's leading edge + Poké Ball top. */
  accent?: string;
};

/** Drop-in replacement for next/link that plays the battle wipe. */
export function TransitionLink({ href, accent, ...rest }: TransitionLinkProps) {
  const navigate = useContext(TransitionContext);
  return (
    <Link
      href={href}
      {...rest}
      onNavigate={(e) => {
        if (!navigate) return;
        e.preventDefault();
        navigate(href, accent);
      }}
    />
  );
}
