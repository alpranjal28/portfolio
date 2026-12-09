"use client";

// Light/dark switch. The theme is the `dark` class on <html>: set before first
// paint by THEME_SCRIPT (themeScript.ts, inlined in layout.tsx), toggled here.
// Light is the default; the OS colour-scheme preference is ignored on purpose.
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY } from "./themeScript";

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
};

const isDark = () => document.documentElement.classList.contains("dark");

export const ThemeToggle = ({ className = "" }: { className?: string }) => {
  // Server snapshot is light, so hydration always matches the static HTML.
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
    } catch {
      // Storage blocked (private mode etc.): the switch still works this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      about="theme"
      aria-label="Dark theme"
      aria-pressed={dark}
      data-test="theme-toggle"
      className={`bg-ink text-paper p-2 rounded-full hover:bg-ink-soft transition-colors ${className}`}
    >
      {dark ? <Sun size={24} aria-hidden /> : <Moon size={24} aria-hidden />}
    </button>
  );
};
