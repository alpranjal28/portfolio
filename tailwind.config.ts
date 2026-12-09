import type { Config } from "tailwindcss";

// Theme colors are CSS variables (RGB channels) set in globals.css, so one
// class works in both themes: light by default, `.dark` on <html> for dark.
const themeColor = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: themeColor("ink"), // primary: text, buttons, rings (black / near-white)
        paper: themeColor("paper"), // text on ink (white / near-black)
        surface: themeColor("surface"), // cards on the gradient
        muted: themeColor("muted"), // secondary text (gray-600)
        "muted-strong": themeColor("muted-strong"), // body text on cards (gray-700)
        "ink-soft": themeColor("ink-soft"), // hover fill for ink buttons (gray-700)
        accent: themeColor("accent"), // accent text: dates, errors (red-600)
        "page-from": themeColor("page-from"), // page gradient, top
        "page-to": themeColor("page-to"), // page gradient, bottom
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
