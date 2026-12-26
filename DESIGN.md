# Design System

The visual language of this portfolio. Everything new should look like it
belongs next to the existing pages. When in doubt, copy an existing pattern
from the page listed under **Reference** rather than inventing a new one.

**Personality:** light, playful, high-contrast. Soft pastel backgrounds,
solid black interactive elements, generous whitespace, and motion everywhere
(page curtains, slide-ins, a custom cursor). Copy is casual and friendly.

---

## 1. Color

Two themes, **light by default**, toggled by `ThemeToggle` (navbar) and
remembered in `localStorage`. Never hard-code black/white/gray for UI: use the
theme colors below. Each is a CSS variable in `globals.css` (values are Tailwind
palette colors) exposed as a Tailwind color in `tailwind.config.ts`, so one
class works in both themes. To add one, define it in **both** `:root` and
`.dark`.

| Role | Classes | Light | Dark | Used for |
|---|---|---|---|---|
| Page background | `bg-gradient-to-b from-page-from to-page-to` | blue-100 → red-200 | indigo-950 → rose-950 | Set once in `TransitionProvider`. Never set a page background yourself. |
| Ink / primary | `bg-ink`, `text-ink`, `ring-ink` | black | zinc-100 | Text, primary buttons, active nav link, logo, timeline line, icon circles |
| On primary | `text-paper` (`bg-paper` for the logo's inner box) | white | zinc-950 | Text on ink |
| Hover | `hover:bg-ink-soft hover:text-paper` | gray-700 | zinc-300 | Nav links, ink buttons, chips |
| Surface | `bg-surface` | white | zinc-900 | Cards and labels on the gradient |
| Muted text | `text-muted`, `text-muted-strong` | gray-600 / gray-700 | zinc-400 / zinc-300 | Secondary labels, card body text |
| Accent text | `text-accent` | red-600 | red-400 | Dates, error messages |
| Accent | `bg-red-400`, `ring-red-400`, `decoration-red-400` | same in both | | Small highlights only: dots, timeline nodes, the wavy underline on the home headline |
| Project gradients | `bg-gradient-to-br` + one of `from-blue-300 to-violet-300`, `from-violet-300 to-purple-300`, `from-purple-300 to-red-300`, `from-red-300 to-blue-300` | same in both | | Frame behind project screenshots; rotate through in this order. Never put text on them |
| Overlays | `bg-black`, `text-white` (literal) | same in both | | Page-transition curtains, mobile menu, image labels |

Rules:
- Pastels are **300 or lighter**; saturated colors (500+) only as tiny accents.
- Inline SVG strokes/fills use `currentColor`, never `#000`, so they follow the theme.
- The custom cursor bubble is frosted glass in both themes: `bg-white/20
  backdrop-blur-sm` in light, `bg-white/30 backdrop-blur-md` with white line
  icons in dark. Don't go below ~30% white in dark: several brand icons are
  black and need the lighter glass behind them.
- Check every change in both themes. Use `dark:` variants only for one-offs;
  anything reusable becomes a theme color.
- No blue→purple button gradients.

## 2. Typography

Font: **Inter** via `next/font` (set in `layout.tsx`). No other fonts.

| Level | Classes | Example |
|---|---|---|
| Display | `text-6xl md:text-8xl` (bold optional), `tracking-wider` for big headlines | 404 heading |
| Hero headline | `text-4xl md:text-5xl 2xl:text-6xl font-semibold`; one key phrase gets `underline decoration-wavy decoration-red-400 decoration-2 whitespace-nowrap` | Home page |
| Page title | `font-bold text-4xl lg:text-5xl tracking-wide` **UPPERCASE** + a one-line `text-lg lg:text-xl` intro | MY WORK |
| Project title | `text-3xl xl:text-5xl font-bold tracking-wide` (featured), `text-2xl font-bold` (grid card) | Portfolio |
| Section title | `font-bold text-2xl lg:text-3xl` **UPPERCASE** | BIOGRAPHY, SKILLS, EXPERIENCE |
| Sub-heading | `text-lg lg:text-xl font-medium capitalize` | Skill groups |
| Body | `text-lg lg:text-xl` (long text), `md:text-xl lg:text-2xl` (hero intro) | |
| Small / meta | `text-sm`, `italic` for quotes & descriptions | Timeline |

When text runs into an inline element, keep the space inside the text
string (`{"…try hard to "}<span>`), not as a separate `{" "}`: Chrome drops a
lone space node from the accessible name when the line wraps there.

Link and button labels are lowercase and conversational ("view my work",
"contact me", "take me home").

## 3. Layout

- Full-screen app shell: navbar is `h-24`, page area is
  `h-[calc(100vh-6rem)]`. **Pages must fill `h-full` of that area and never
  exceed it** — anything taller (e.g. `h-screen`, `100vh`) spills past the
  gradient and shows a black bar. Scroll inside the page instead.
- Horizontal padding scale (match the navbar):
  `px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48`.
- Desktop splits into two halves: `flex flex-col lg:flex-row` with
  `lg:w-1/2` children, content centered with `items-center justify-center`.
- Long pages scroll inside the page container with
  `overflow-y-auto scrollbar-hide snap-y snap-mandatory scroll-smooth`;
  each section is `snap-start` and usually `min-h-[calc(100vh-6rem)]`.
- Vertical rhythm: `gap-4`/`gap-6` within a block, `gap-8`/`gap-12` between
  blocks, `gap-24 → xl:gap-64` between full sections.

## 4. Components

**Primary button / link**
```tsx
<Link className="px-4 py-2 rounded-lg ring-2 ring-ink bg-ink text-paper">view my work</Link>
```
**Secondary button** — same, without the fill:
```tsx
<Link className="px-4 py-2 rounded-lg ring-2 ring-ink">contact me</Link>
```
**Chip** (skills, tags) — outlined by default; solid black only for the few
items being highlighted (e.g. "Core stack"), so emphasis stays meaningful:
```tsx
<button className="rounded px-3 py-1.5 text-sm lg:text-base ring-2 ring-ink hover:bg-ink hover:text-paper transition-colors flex items-center gap-1.5">
  <span className="w-2 h-2 rounded-full bg-red-400" /> label
</button>
```
Highlighted: `rounded-lg px-5 py-3 font-semibold bg-ink text-paper hover:bg-ink-soft`.
As a toggle (e.g. contact topics): same outlined chip, `aria-pressed`, solid
black when selected.

**Group label** (small index heading above a set of chips):
`text-sm font-semibold uppercase tracking-wider text-muted`.

**Nav link:** `rounded p-1 hover:bg-ink-soft hover:text-paper transition-colors`,
active = `bg-ink text-paper`.

**Round CTA:** black circle with white text (`rounded-full bg-ink text-paper`),
optionally inside a rotating text ring (portfolio "hire me"). Size the ring
text with `fontSize` so it fits the circle's circumference; don't use
`textLength`, which Firefox ignores on `textPath` (the ends overlap).

**Project card** — white card (`bg-surface rounded-xl p-4 md:p-5`), screenshot
in a gradient frame (`aspect-[16/10]`, image `object-contain`), title + year
(`text-accent`), 1–2 sentence summary, tags, then **live site** (primary)
and **source** (secondary) links with descriptive `aria-label`s. One
featured project gets a wider two-column card on top with a few highlights.
Only the strongest work gets cards (3 columns on `xl`); older learning
projects go in the "earlier projects" list: one row each with year, title,
summary and compact links, no screenshot.
A project may set `video` (constants) to show a looping preview instead of the
screenshot: muted, plays only on screen, poster under reduced motion, always
with a pause button (`components/projectVideo.tsx`). The poster image always
renders underneath; the video fades in only once it plays, and is dropped
(image kept, with the label as alt) if it can't load. Keep clips ~15s, 720p,
WebM + MP4 under ~1 MB each, in `public/projects/`. Don't put a
scroll-triggered (`whileInView`) reveal on above-the-fold content: if the
in-view check misses, it stays invisible.

**Tag** (read-only tech list): a list item, not a button —
`rounded px-2 py-0.5 text-xs md:text-sm font-medium ring-2 ring-ink`;
solid black for the one tag worth pointing at (e.g. Playwright).

**White label card:** `bg-surface p-3 font-semibold rounded-lg` (one corner
squared toward its anchor, e.g. `rounded-s-lg rounded-b-lg`).

**Form** — white card (`bg-surface rounded-xl p-6 md:p-8`), uppercase section
title, every field wrapped in a `<label>` with a visible `text-sm
font-semibold` caption:
```tsx
<input className="w-full rounded-lg bg-surface/60 ring-2 ring-ink/10 focus:ring-ink outline-none p-3 transition-shadow placeholder:text-muted" />
```
Submit is a full-width primary button; disable it and say "sending…" while
busy. Status text: `text-green-700` / `text-accent`, inside an
`aria-live="polite"` region.

**Sidebar (desktop)** — a sticky `aside` (`w-80 xl:w-96`, `sticky top-16`) holding a
white profile card and a section progress list drawn like the timeline (line +
`ring-red-400` dots; reached dots fill `bg-red-400`). Hidden below `lg`.

**Toasts:** `react-toastify`, already mounted in `layout.tsx`
(bottom-right, dark theme, 1s). Use `toast("...")`; don't add another container.

Radius scale: `rounded` (chips, small), `rounded-lg` (buttons, cards),
`rounded-xl` (large panels), `rounded-full` (dots, avatar, round CTA).

## 5. Motion (framer-motion)

| Pattern | Spec |
|---|---|
| Page enter | Wrap every page: `initial={{ y: "-200vh" }} animate={{ y: "0%" }} transition={{ duration: 0.5 }}` on a `h-full` `motion.div` |
| Route curtains | Handled by `TransitionProvider` (black panels, 0.4s easeOut). They slide (`y`), never resize: animating `height` counts as layout shift (CLS) and re-lays out the page every frame. Don't add your own. |
| Section reveal | `useInView(ref, { once: true })` → slide in from `x: "-100vw"` to `x: 0` |
| Idle hint | Scroll-mouse icon bobbing: `opacity 0.2→1, y 0→10px`, `repeat: Infinity, duration: 3, easeInOut` |
| Decorative spin | `rotate: 360`, `duration: 8, ease: "linear", repeat: Infinity` |
| Seasonal particles | Handled by `TransitionProvider` (`components/seasonalParticles.tsx`): snow, petals, fireflies or leaves by the visitor's month, behind all content. Keep it faint, slow (15–25s to cross) and sparse; off under reduced motion, with an off switch (bottom-left corner; in the menu on phones). Preview with `?season=winter\|spring\|summer\|autumn`. |
| Press | `whileTap={{ scale: 0.98 }}` |
| Hover color | `transition-colors` (Tailwind), ~100–300ms |

Keep infinite loops to small decorative elements, never body text.

## 6. Custom cursor

On fine-pointer devices `Cursor` replaces hover feedback with a blurred circle
that shows an icon. To hook into it:
- Internal links to `/`, `/about`, `/portfolio`, `/contact` and external
  `http…` links get icons automatically.
- Copy-to-clipboard buttons: add `about="copy"`.
- Skill/tech icons: set `about="<tech name>"` and add a matching branch in
  `cursor.tsx` (icon in `components/icons.tsx`).

Every clickable element must be an `<a>`/`<Link>` or `<button>` so the cursor
detects it.

## 7. Icons & imagery

- UI icons: `lucide-react`. Brand/tech icons: `components/icons.tsx`
  (accept a `color` prop where needed — `white` on black backgrounds).
- `next/image` with `unoptimized` (static export). Remote images only from
  domains in `next.config.mjs`. Nothing is compressed at build time, so
  convert local images yourself: WebP (keeps transparency), e.g. the
  portrait `public/hero.webp` (quality 82).

## 8. Voice

Short, warm, a little playful — "Say hello!!", "Lost?", "This page went out
for coffee and never came back." Avoid corporate phrasing.

## Reference

| Pattern | Best example |
|---|---|
| Two-column hero, core-stack chips, buttons, latest-work teaser | `src/app/page.tsx` |
| Section titles, chips, timeline, scroll hint | `src/components/about/sections.tsx` |
| Sticky sidebar: profile card + section progress | `src/app/about/page.tsx` |
| Featured card, project grid, tags, round CTA | `src/app/portfolio/page.tsx` |
| Centered message page | `src/app/not-found.tsx` |
| Form, topic chips, thank-you state | `src/app/contact/page.tsx` |
| Profile card (About sidebar, contact page) | `src/components/profileCard.tsx` |
| Shell, curtains, background | `src/components/transitionProvider.tsx` |
