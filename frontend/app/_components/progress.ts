"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny persistent "save file": which experience badges have been earned and
 * which Pokédex (project) entries have been caught. Stored in localStorage so
 * it survives reloads; every component reading it re-renders on change.
 */

export type Progress = { badges: string[]; caught: string[] };

const KEY = "pkmn-progress-v1";
const EMPTY: Progress = { badges: [], caught: [] };

let cache: Progress | null = null;
const listeners = new Set<() => void>();

function read(): Progress {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<Progress>) : {};
    cache = {
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      caught: Array.isArray(parsed.caught) ? parsed.caught : [],
    };
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: Progress) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode / storage full — progress just won't persist */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keep multiple tabs in sync.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Record a badge / catch. No-op if already recorded. */
export function record(kind: keyof Progress, id: string) {
  const current = read();
  if (current[kind].includes(id)) return;
  write({ ...current, [kind]: [...current[kind], id] });
}

export function resetProgress() {
  write(EMPTY);
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
