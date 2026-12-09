"use client";

// Portfolio: a featured project card, a grid of the strongest other work,
// then a compact list of earlier projects (data in src/constants). Text sits on white cards (black ink); the pastel
// project gradients frame the screenshots instead of sitting under text.
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import {
  earlierProjects,
  featuredProject as featured,
  projects,
  type Project,
} from "@/constants";
import { ProjectVideo } from "@/components/projectVideo";

// Project gradients from DESIGN.md, rotated in order.
const GRADIENTS = [
  "from-blue-300 to-violet-300",
  "from-violet-300 to-purple-300",
  "from-purple-300 to-red-300",
  "from-red-300 to-blue-300",
];

// Images are served `unoptimized` (static export), so let Cloudinary resize
// and pick the best format (AVIF/WebP) instead of shipping the original PNG.
const optimizedImage = (url: string) =>
  url.replace("/image/upload/", "/image/upload/f_auto,q_auto,c_limit,w_1200/");

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const Tags = ({
  tags,
  highlight = [],
}: {
  tags: string[];
  highlight?: string[];
}) => (
  <ul className="flex flex-wrap gap-2 px-0.5" aria-label="Built with">
    {tags.map((tag) => (
      <li
        key={tag}
        className={`rounded px-2 py-0.5 text-xs md:text-sm font-medium ring-2 ring-ink ${
          highlight.includes(tag) ? "bg-ink text-paper" : ""
        }`}
      >
        {tag}
      </li>
    ))}
  </ul>
);

const ProjectLinks = ({
  project,
  compact = false,
}: {
  project: Project;
  /** Smaller buttons kept on one line, for the earlier-projects rows. */
  compact?: boolean;
}) => {
  const label = project.liveLabel ?? "live site";
  const size = compact
    ? "px-3 py-1.5 text-sm"
    : "px-4 py-2 text-sm md:text-base";
  return (
    <div
      className={`flex items-center gap-3 px-0.5 ${
        compact ? "shrink-0" : "flex-wrap"
      }`}
    >
      {project.live ? (
        <Link
          href={project.live}
          {...external}
          aria-label={`${label[0].toUpperCase()}${label.slice(1)}: ${project.title} (opens in a new tab)`}
          className={`${size} rounded-lg ring-2 ring-ink bg-ink text-paper hover:bg-ink-soft hover:ring-ink-soft transition-colors flex items-center gap-1.5`}
        >
          {label} <ArrowUpRight size={16} aria-hidden />
        </Link>
      ) : (
        <span className="text-sm text-muted">no longer hosted</span>
      )}
      {project.source && (
        <Link
          href={project.source}
          {...external}
          aria-label={`Source code: ${project.title} on GitHub (opens in a new tab)`}
          className={`${size} rounded-lg ring-2 ring-ink hover:bg-ink hover:text-paper transition-colors flex items-center gap-1.5`}
        >
          <Github size={16} aria-hidden /> source
        </Link>
      )}
    </div>
  );
};

const Screenshot = ({
  project,
  gradient,
  priority = false,
  sizes,
}: {
  project: Project;
  gradient: string;
  priority?: boolean;
  sizes: string;
}) =>
  project.video ? (
    // Video previews are 16:9: pad the frame around them instead of fixing
    // its ratio, so the recording isn't letterboxed.
    <div className={`rounded-lg bg-gradient-to-br ${gradient} p-4 md:p-6`}>
      <ProjectVideo {...project.video} />
    </div>
  ) : (
    <div
      className={`relative aspect-[16/10] rounded-lg bg-gradient-to-br ${gradient} overflow-hidden`}
    >
      <div className="absolute inset-4 md:inset-6">
        <Image
          src={optimizedImage(project.img)}
          alt={`Screenshot of ${project.title}`}
          fill
          priority={priority}
          sizes={sizes}
          className="object-contain drop-shadow-lg"
        />
      </div>
    </div>
  );

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.4 },
} as const;

const PortfolioPage = () => (
  <motion.div
    className="h-full"
    initial={{ y: "-200vh" }}
    animate={{ y: "0%" }}
    transition={{ duration: 0.5 }}
  >
    <div className="h-full overflow-y-auto scrollbar-hide scroll-smooth">
      <div className="px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48 pt-8 pb-16 flex flex-col gap-12">
        {/* header */}
        <header className="flex flex-col gap-3">
          <h1 className="font-bold text-4xl lg:text-5xl tracking-wide">
            MY WORK
          </h1>
          <p className="text-lg lg:text-xl max-w-2xl">
            Things I&apos;ve built, and then tried hard to break.
          </p>
        </header>

        {/* featured: no scroll-triggered reveal. It sits at the top, already
            moves in with the page, and must never get stuck invisible. */}
        <article
          data-test="featured-project"
          className="bg-surface rounded-xl p-4 md:p-6 lg:p-8 grid lg:grid-cols-5 gap-6 lg:gap-10 items-center"
        >
          <div className="lg:col-span-3">
            <Screenshot
              project={featured}
              gradient={GRADIENTS[0]}
              priority
              sizes="(min-width: 1024px) 60vw, 100vw"
            />
          </div>
          <div className="lg:col-span-2 flex flex-col gap-4">
            <p className="text-sm font-semibold uppercase tracking-wider text-muted flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-400" aria-hidden />
              featured · {featured.year}
            </p>
            <h2 className="text-3xl xl:text-5xl font-bold tracking-wide">
              {featured.title}
            </h2>
            <p className="text-lg">{featured.summary}</p>
            <ul className="flex flex-col gap-2 text-muted-strong">
              {featured.highlights?.map((h) => (
                <li key={h} className="flex gap-2">
                  <span
                    className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-ink"
                    aria-hidden
                  />
                  {h}
                </li>
              ))}
            </ul>
            <Tags tags={featured.tags} highlight={featured.highlightTags} />
            <ProjectLinks project={featured} />
          </div>
        </article>

        {/* grid */}
        <section
          aria-labelledby="more-projects"
          className="flex flex-col gap-6"
        >
          <h2
            id="more-projects"
            className="text-sm font-semibold uppercase tracking-wider text-muted"
          >
            more projects
          </h2>
          <ul className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {projects.map((project, i) => (
              <motion.li
                key={project.title}
                {...reveal}
                data-test="project-card"
                className="bg-surface rounded-xl p-4 md:p-5 flex flex-col gap-4 transition-shadow hover:shadow-xl"
              >
                <Screenshot
                  project={project}
                  gradient={GRADIENTS[(i + 1) % GRADIENTS.length]}
                  sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
                />
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <span className="text-sm font-semibold text-accent">
                    {project.year}
                  </span>
                </div>
                <p className="text-muted-strong grow">{project.summary}</p>
                <Tags tags={project.tags} highlight={project.highlightTags} />
                <ProjectLinks project={project} />
              </motion.li>
            ))}
          </ul>
        </section>

        {/* earlier: learning projects as compact rows, no screenshots */}
        <section
          aria-labelledby="earlier-projects"
          className="flex flex-col gap-4"
        >
          <h2
            id="earlier-projects"
            className="text-sm font-semibold uppercase tracking-wider text-muted"
          >
            earlier projects
          </h2>
          <ul className="flex flex-col bg-surface rounded-xl divide-y divide-ink/10">
            {earlierProjects.map((project) => (
              <li
                key={project.title}
                data-test="earlier-project"
                className="p-4 md:px-6 flex flex-col md:flex-row md:items-center gap-3 md:gap-6"
              >
                <span className="text-sm font-semibold text-accent md:w-12 shrink-0">
                  {project.year}
                </span>
                <div className="flex flex-col grow">
                  <h3 className="font-bold text-lg">{project.title}</h3>
                  <p className="text-muted-strong text-sm md:text-base">
                    {project.summary}
                  </p>
                </div>
                <ProjectLinks project={project} compact />
              </li>
            ))}
          </ul>
        </section>

        {/* closing */}
        <section className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 text-center md:text-left">
          <div className="flex flex-col gap-2">
            <h2 className="font-bold text-2xl lg:text-3xl">
              HAVE A PROJECT IN MIND?
            </h2>
            <p className="text-lg">I&apos;d love to hear about it.</p>
          </div>
          <div className="relative">
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 8, ease: "linear", repeat: Infinity }}
              viewBox="70 70 160 160"
              className="w-40 h-40 md:w-48 md:h-48"
              aria-hidden
            >
              <defs>
                <path
                  id="circlePath"
                  d="M 150, 150 m -60, 0 a 60,60 0 0,1 120,0 a 60,60 0 0,1 -120,0 "
                />
              </defs>
              <text fill="currentColor">
                {/* Sized so the text (~370 units) just fits the circle's
                    377-unit circumference. Don't use textLength: Firefox
                    ignores it on textPath and the ends overlap. */}
                <textPath href="#circlePath" fontSize={18.5}>
                  QA Lead · Frontend · Playwright · Next.js ·
                </textPath>
              </text>
            </motion.svg>
            <Link
              href="/contact"
              className="w-24 h-24 md:h-28 md:w-28 absolute inset-0 m-auto bg-ink text-paper rounded-full flex items-center justify-center hover:bg-ink-soft transition-colors"
            >
              hire me
            </Link>
          </div>
        </section>
      </div>
    </div>
  </motion.div>
);

export default PortfolioPage;
