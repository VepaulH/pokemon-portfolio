"use client";

import {
  Children,
  ReactElement,
  ReactNode,
  cloneElement,
  isValidElement,
  useEffect,
  useState,
} from "react";

type Props = {
  children: ReactNode;
  /** Show the blinking ▼ "press A to continue" indicator in the corner. */
  showContinueArrow?: boolean;
  /** Type the text out one character at a time. Re-key the box to replay. */
  typewriter?: boolean;
  /** Milliseconds per character when typing. */
  speed?: number;
  /** Delay before typing starts. */
  startDelay?: number;
  className?: string;
};

export function DialogBox({
  children,
  showContinueArrow = false,
  typewriter = false,
  speed = 30,
  startDelay = 0,
  className = "",
}: Props) {
  const total = countChars(children);
  const [shown, setShown] = useState(typewriter ? 0 : total);
  const done = shown >= total;

  useEffect(() => {
    if (!typewriter) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = window.setTimeout(() => setShown(total), 0);
      return () => window.clearTimeout(t);
    }
    let interval = 0;
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setShown((n) => {
          if (n + 1 >= total) window.clearInterval(interval);
          return Math.min(total, n + 1);
        });
      }, speed);
    }, startDelay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [typewriter, total, speed, startDelay]);

  return (
    <div
      className={`pkmn-box relative px-6 py-5 leading-relaxed ${className}`}
      onClick={() => setShown(total)}
    >
      {/* Full text reserves the box's final size so layout doesn't jump while typing */}
      <div className="text-[14px] sm:text-[16px] relative">
        <span className="sr-only">{children}</span>
        <span className="invisible" aria-hidden>
          {children}
        </span>
        <span className="absolute inset-0" aria-hidden>
          {done ? children : sliceNode(children, { left: shown })}
          {!done && <span className="pkmn-caret" aria-hidden />}
        </span>
      </div>
      {showContinueArrow && done && (
        <span
          aria-hidden
          className="pkmn-nudge absolute bottom-2 right-3 text-pkmn-text text-xs"
        >
          ▼
        </span>
      )}
    </div>
  );
}

function countChars(node: ReactNode): number {
  let n = 0;
  Children.forEach(node, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      n += String(child).length;
    } else if (isValidElement<{ children?: ReactNode }>(child)) {
      n += countChars(child.props.children);
    }
  });
  return n;
}

/** Returns `node` truncated to the first `budget.left` characters of text. */
function sliceNode(node: ReactNode, budget: { left: number }): ReactNode {
  return Children.map(node, (child) => {
    if (budget.left <= 0) return null;
    if (typeof child === "string" || typeof child === "number") {
      const s = String(child);
      const out = s.slice(0, budget.left);
      budget.left -= out.length;
      return out;
    }
    if (isValidElement<{ children?: ReactNode }>(child)) {
      return cloneElement(
        child as ReactElement<{ children?: ReactNode }>,
        undefined,
        sliceNode(child.props.children, budget),
      );
    }
    return child;
  });
}
