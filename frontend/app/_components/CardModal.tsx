"use client";

import { useCallback, useEffect, useState } from "react";
import { HoloTilt } from "./HoloTilt";

type Props = {
  image: string;
  message: string;
  onClose: () => void;
  large?: boolean;
};

const CLOSE_MS = 220;

/** Trading-card viewer — the card flips in, shimmers like a holo, flips out on close. */
export function CardModal({ image, message, onClose, large = false }: Props) {
  const [closing, setClosing] = useState(false);

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(onClose, CLOSE_MS);
  }, [onClose]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [close]);

  return (
    <div
      className={`pkmn-modal-backdrop fixed inset-0 z-50 flex items-center justify-center px-4 ${
        closing ? "is-closing" : ""
      }`}
      style={{ background: "rgba(10,10,20,0.75)", backdropFilter: "blur(3px)" }}
      onClick={close}
      role="dialog"
      aria-modal
      aria-label={message}
    >
      <div
        className={`pkmn-modal-card pkmn-box px-6 py-5 flex flex-col items-center gap-4 w-full ${
          large ? "max-w-2xl" : "max-w-xs"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-[10px] sm:text-[11px] tracking-wider text-center leading-relaxed">
          {message}
        </p>
        <HoloTilt className="w-full" max={large ? 5 : 12}>
          <div className="pkmn-holo w-full rounded border-2 border-pkmn-box-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="card" className="block w-full" />
          </div>
        </HoloTilt>
        <button className="pkmn-btn text-[9px] tracking-wider" onClick={close} autoFocus>
          CLOSE
        </button>
      </div>
    </div>
  );
}
