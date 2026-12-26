"use client";

// A very mild seasonal backdrop: snow, petals, fireflies or leaves drifting
// over the page gradient, behind all content. Decorative only: it ignores
// clicks, is hidden from screen readers, and never runs under reduced motion.
// It has an off switch because motion over 5 seconds needs one (WCAG 2.2.2).
import { Flower2, Leaf, Snowflake, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import { setSeasonalEffect, useSeasonalEffect, type Season } from "./season";

type Look = {
  /** Particles on wide screens / phones. */
  count: [number, number];
  /** Radius range in px. */
  size: [number, number];
  /** Peak opacity in the light / dark theme. */
  alpha: [number, number];
  /** RGB colours for the light / dark theme. */
  colors: [string[], string[]];
  /** Sideways sway in px. */
  sway: number;
  rises?: boolean;
};

const LOOKS: Record<Season, Look> = {
  winter: {
    count: [30, 12],
    size: [1.2, 2.4],
    alpha: [0.9, 0.4],
    colors: [["255 255 255"], ["255 255 255"]],
    sway: 14,
  },
  spring: {
    count: [14, 6],
    size: [4, 5.5],
    alpha: [0.5, 0.35],
    colors: [
      ["244 114 182", "251 146 170"],
      ["249 168 212", "251 207 232"],
    ],
    sway: 30,
  },
  summer: {
    count: [14, 6],
    size: [1.4, 2.2],
    alpha: [0.6, 0.6],
    colors: [["217 119 6"], ["253 224 71"]],
    sway: 22,
    rises: true,
  },
  autumn: {
    count: [12, 5],
    size: [4.5, 6],
    alpha: [0.45, 0.4],
    colors: [
      ["194 65 12", "185 28 28", "180 83 9"],
      ["251 146 60", "248 113 113", "251 191 36"],
    ],
    sway: 34,
  },
};

/** Position is a fraction of the screen, so resizing needs no reset. */
type Particle = {
  x: number;
  y: number;
  /** 0..1, scales size, speed and opacity: small ones look further away. */
  depth: number;
  phase: number;
  spin: number;
  color: number;
};

const FRAME_MS = 1000 / 30;
const START_DELAY_MS = 1000;
const FADE_IN_S = 2;

// Kept outside React: the canvas remounts on each route change (it lives under
// the route curtains) and the particles should carry on where they were.
const scene = {
  season: null as Season | null,
  particles: [] as Particle[],
  time: 0,
};

const setScene = (season: Season) => {
  if (scene.season === season) return;
  scene.season = season;
  scene.time = 0;
  scene.particles = Array.from({ length: LOOKS[season].count[0] }, () => ({
    x: Math.random(),
    y: Math.random(),
    depth: Math.random(),
    phase: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.8,
    color: Math.floor(Math.random() * 6),
  }));
};

/** Draws one particle at the origin; the caller has set position and colour. */
const drawShape = (
  ctx: CanvasRenderingContext2D,
  season: Season,
  r: number,
) => {
  ctx.beginPath();
  if (season === "winter") {
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
  } else if (season === "summer") {
    const peak = ctx.globalAlpha;
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    // A soft halo, without the cost of shadowBlur.
    ctx.globalAlpha = peak * 0.2;
    ctx.beginPath();
    ctx.arc(0, 0, r * 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (season === "spring") {
    // Petal: pointed at the base, round at the tip.
    ctx.moveTo(0, r);
    ctx.bezierCurveTo(-r * 1.2, 0, -r * 0.6, -r, 0, -r * 0.8);
    ctx.bezierCurveTo(r * 0.6, -r, r * 1.2, 0, 0, r);
    ctx.fill();
  } else {
    // Leaf: pointed at both ends, with a short stem.
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(r, -r * 0.1, 0, r);
    ctx.quadraticCurveTo(-r, -r * 0.1, 0, -r);
    ctx.fill();
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, r * 0.8);
    ctx.lineTo(0, r * 1.5);
    ctx.stroke();
  }
};

/** Moves the scene on by `dt` seconds and paints it. */
const paint = (
  ctx: CanvasRenderingContext2D,
  season: Season,
  width: number,
  height: number,
  dt: number,
) => {
  const look = LOOKS[season];
  const theme = document.documentElement.classList.contains("dark") ? 1 : 0;
  const colors = look.colors[theme];
  const visible = look.count[width < 768 ? 1 : 0];
  const margin = 20 / height;
  scene.time += dt;
  const fadeIn = Math.min(1, scene.time / FADE_IN_S);

  ctx.clearRect(0, 0, width, height);
  for (const p of scene.particles.slice(0, visible)) {
    // 15 to 25 seconds to cross the screen.
    const step = dt / (25 - 10 * p.depth);
    p.y += look.rises ? -step : step;
    if (p.y > 1 + margin || p.y < -margin) {
      p.y = look.rises ? 1 + margin : -margin;
      p.x = Math.random();
    }
    const swing = Math.sin(scene.time * 0.5 + p.phase);
    const twinkle =
      season === "summer" ? (1 + Math.sin(scene.time * 1.2 + p.phase)) / 2 : 1;
    const color = `rgb(${colors[p.color % colors.length]})`;

    ctx.save();
    ctx.translate(p.x * width + swing * look.sway, p.y * height);
    ctx.rotate(p.phase + scene.time * p.spin + swing * 0.4);
    ctx.globalAlpha =
      look.alpha[theme] * (0.5 + 0.5 * p.depth) * fadeIn * twinkle;
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    drawShape(
      ctx,
      season,
      look.size[0] + (look.size[1] - look.size[0]) * p.depth,
    );
    ctx.restore();
  }
};

/** The canvas. Render it first inside an `isolate` parent that has the page background. */
export const SeasonalParticles = () => {
  const { season, enabled } = useSeasonalEffect();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !season || !enabled) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      // Slow drift doesn't need 60fps; the 2ms slack absorbs timer jitter.
      if (now - last < FRAME_MS - 2) return;
      // Browsers stop frames in hidden tabs: cap the gap so nothing jumps.
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (width && height) paint(ctx, season, width, height, dt);
    };
    const start = () => {
      setScene(season);
      resize();
      window.addEventListener("resize", resize);
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    // The first start waits, to stay out of the way of the page loading.
    const timer = setTimeout(start, scene.season ? 0 : START_DELAY_MS);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [season, enabled]);

  if (!season || !enabled) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden
      data-test="seasonal-particles"
      className="fixed inset-0 -z-10 h-full w-full pointer-events-none"
    />
  );
};

const ICONS = {
  winter: Snowflake,
  spring: Flower2,
  summer: Sparkles,
  autumn: Leaf,
};

/**
 * The off switch. Renders nothing when there is no effect to turn off.
 * `className` sets its colours and position (which must not be static: the
 * "off" slash is placed inside it).
 */
export const SeasonalToggle = ({
  className,
  iconSize = 16,
}: {
  className: string;
  iconSize?: number;
}) => {
  const { season, enabled } = useSeasonalEffect();
  if (!season) return null;
  const Icon = ICONS[season];
  return (
    <button
      type="button"
      onClick={() => setSeasonalEffect(!enabled)}
      about="season"
      aria-label="Seasonal background effect"
      aria-pressed={enabled}
      data-test="seasonal-toggle"
      className={`rounded-full p-2 transition-colors ${className}`}
    >
      <Icon
        size={iconSize}
        aria-hidden
        className={enabled ? "" : "opacity-40"}
      />
      {!enabled && (
        <span
          aria-hidden
          className="absolute inset-0 m-auto h-0.5 w-3/5 -rotate-45 rounded bg-current"
        />
      )}
    </button>
  );
};
