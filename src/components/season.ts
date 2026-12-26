// Which seasonal effect to show, and whether the visitor wants it. Shared by
// the particle canvas and its off switch (seasonalParticles.tsx).
import { useSyncExternalStore } from "react";

export const SEASONS = ["winter", "spring", "summer", "autumn"] as const;
export type Season = (typeof SEASONS)[number];

export const SEASON_STORAGE_KEY = "seasonal-effect";

/** Northern-hemisphere season: Dec-Feb winter, Mar-May spring, and so on. */
export const seasonOf = (date: Date): Season =>
  SEASONS[Math.floor(((date.getMonth() + 1) % 12) / 3)];

const listeners = new Set<() => void>();
// Fallback for when storage is blocked: the switch still works this visit.
let choice: boolean | null = null;

const reducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)");

const subscribe = (onChange: () => void) => {
  const query = reducedMotion();
  listeners.add(onChange);
  query?.addEventListener("change", onChange);
  return () => {
    listeners.delete(onChange);
    query?.removeEventListener("change", onChange);
  };
};

/** Null when there is nothing to show (reduced motion). */
const getSeason = (): Season | null => {
  if (reducedMotion()?.matches) return null;
  // ?season=autumn previews another season.
  const preview = new URLSearchParams(window.location.search).get("season");
  return SEASONS.find((s) => s === preview) ?? seasonOf(new Date());
};

const getEnabled = () => {
  if (choice !== null) return choice;
  try {
    return localStorage.getItem(SEASON_STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
};

export const setSeasonalEffect = (on: boolean) => {
  choice = on;
  try {
    localStorage.setItem(SEASON_STORAGE_KEY, on ? "on" : "off");
  } catch {
    // Storage blocked (private mode etc.): `choice` covers this visit.
  }
  listeners.forEach((notify) => notify());
};

/** Season is null on the server: a static export can't know today's date. */
export const useSeasonalEffect = () => ({
  season: useSyncExternalStore(subscribe, getSeason, () => null),
  enabled: useSyncExternalStore(subscribe, getEnabled, () => true),
});
