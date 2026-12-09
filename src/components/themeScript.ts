// Shared by layout.tsx (a server component) and ThemeToggle. Kept out of the
// "use client" toggle file: a server component importing from it would get a
// client reference instead of this string.
export const THEME_STORAGE_KEY = "theme";

/** Inline <head> script: applies a saved dark theme before the page paints. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;
