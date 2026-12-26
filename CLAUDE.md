# CLAUDE.md

Personal portfolio site — Next.js 16 (App Router), React 19, TypeScript,
Tailwind CSS 3, framer-motion, zustand.

## Commands

- `npm run dev` — dev server (Turbopack) at http://localhost:3000
- `npm run build` — static export to `out/` (`output: "export"`)
- `npm run lint` — ESLint 9 flat config (`eslint.config.mjs`, next core-web-vitals)
- `npm test` — Jest + Testing Library (`__tests__/`)
- `npm run test:e2e` — Cypress against the dev server (`cypress/e2e/`)
- Type check: `npx tsc --noEmit`

## Design

**Follow `DESIGN.md` for every UI change.** Key rules:
- Pages render inside `TransitionProvider`, which owns the gradient
  background, navbar (`h-24`) and route curtains. A page must fill `h-full`
  and never be taller — no `h-screen`/`100vh` inside pages.
- Wrap each page in the standard enter animation
  (`motion.div`, `y: "-200vh" → "0%"`, 0.5s).
- Light/dark themes (light default, toggle in the navbar): use the theme
  colors (`ink`, `paper`, `surface`, `muted`, `accent`…), never literal
  black/white/gray, and check both themes. Pastel gradients, red-400 accents.
- Clickable things are `<Link>`/`<button>` so the custom cursor picks them up;
  use `about="copy"` / `about="<tech>"` for cursor icons.
- Icon-only links/buttons need an `aria-label`; external links get
  `target="_blank" rel="noopener noreferrer"`.
- Motion respects the OS "reduce motion" setting via `MotionConfig` in
  `TransitionProvider`. When a component checks `useReducedMotion`, change
  only `transition`, never `initial`, or hydration breaks.

## Architecture

- `src/app/` — routes: `/` (home), `/about`, `/portfolio`, `/contact`,
  `not-found.tsx`. Pages are client components (framer-motion).
- `src/components/` — navbar (desktop + `navbarMobile`), `cursor`,
  `transitionProvider`, `copyEmail`, `icons.tsx` (brand/tech SVGs),
  `profileCard`, `projectVideo`, `themeToggle`, `seasonalParticles` (canvas
  backdrop + off switch; month logic in `season.ts`; preview any season with
  `?season=autumn`).
- `src/store/` — zustand stores (`cursorStore`, `navStore`).
- `src/constants/` — `skills` (About page groups + cursor icons; titles are
  cursor keys) and `experiences` (About page timeline, newest first).
- `src/constants/` also holds the portfolio projects: `featuredProject`,
  `projects` (cards, strongest first) and `earlierProjects` (compact rows).
  `source` = GitHub repo; omit `live` when a demo is down (shows "no longer
  hosted"); `liveLabel` renames the live button (e.g. "test report").
- Résumé: `public/pranjal-lakra-resume.pdf` (public copy, no phone number),
  linked via `CONTACT.resume` from the home buttons and `ProfileCard`.
  To update, replace the file and keep the name.
- About page: sections live in `src/components/about/sections.tsx`; the page
  adds a desktop sidebar (profile card + section progress via
  `useActiveSection`). Section ids: `about-me`, `skills`, `experience`, `next`.
- SEO: site-wide metadata in `src/app/layout.tsx`; each route has a tiny
  `layout.tsx` exporting its title/description (pages are client components
  and can't export metadata). Spread `baseOpenGraph` from
  `src/app/sharedMetadata.ts` — nested `openGraph` replaces the parent's.
  Link-preview image: `src/app/og.png/route.tsx`; also `robots.ts`,
  `sitemap.ts` (add new routes there). Live URL: `SITE_URL` in constants.

## Gotchas

- **Theme:** `THEME_SCRIPT` (`components/themeScript.ts`) is inlined in
  `<head>` to apply a saved dark theme before paint; `<html>` has
  `suppressHydrationWarning` for it. Keep the script in that plain module, not
  the `"use client"` toggle (a server component would import a reference).
  Tailwind config changes need a dev-server restart.
- **Static export:** no server actions or runtime server code. Route
  handlers only as build-time `GET` with `dynamic = "force-static"`
  (like `og.png`). Anything random/time-based must run on the client (`useEffect`),
  otherwise it is frozen at build time.
- Contact form uses EmailJS from the browser; keys come from
  `NEXT_PUBLIC_SERVICE_EMAIL_ID`, `NEXT_PUBLIC_TEMPLATE_ID`,
  `NEXT_PUBLIC_PUBLIC_KEY` in `.env.local` (never commit it).
- Images are `unoptimized`; remote hosts must be allowed in
  `next.config.mjs`.
- Cloudinary images: request a resized/auto-format version via the URL
  (`/upload/f_auto,q_auto,c_limit,w_1200/`) — see `optimizedImage` in the
  portfolio page — rather than the original upload.
- Some files use CRLF line endings; preserve them when editing.
- Toasts: one `ToastContainer` lives in `layout.tsx`; just call `toast()`.
- Tests rely on `data-test` attributes — keep them when editing markup.
