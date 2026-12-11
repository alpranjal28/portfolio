"use client";

// The About page's sections, shared by /about and the layout prototypes.
// Each takes an optional `id` (for in-page navigation) and `className`.
import { coreSkills, experiences, skillGroupLabels, skills } from "@/constants";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

type SectionProps = { id?: string; className?: string };

type Skill = (typeof skills)[number];

export const AboutBio = ({ id, className = "" }: SectionProps) => (
  <div
    id={id}
    className={`flex flex-col gap-12 justify-start snap-start scroll-mt-8 ${className}`}
  >
    {/* BIOGRAPHY TITLE */}
    <h1 className="top-0 font-bold text-2xl lg:text-3xl">ABOUT ME</h1>
    {/* BIOGRAPHY DESCRIPTION */}
    <div className="text-lg lg:text-xl space-y-4">
      <p>
        I&apos;m a QA Lead and frontend developer at Zendr Business. I joined in August
        2025 to build the Next.js dashboard and its component library, and since
        July 2026 I&apos;ve led QA: test strategy, a 400+ case Playwright
        regression suite, calculation checks from invoices to stock levels, and
        API testing. Building software and then trying hard to break it
        means I care about both halves: how it&apos;s made, and whether it holds
        up.
      </p>
      <p>
        I came to tech from science. An M.Sc. in Plant Biotechnology taught me
        to form a hypothesis, test it and trust the data, a habit that carries
        straight into debugging. Outside work I build full-stack projects like
        Draw.app, a real-time collaborative drawing tool made with Next.js,
        Express, WebSockets and PostgreSQL.
      </p>
    </div>
    {/* BIOGRAPHY QUOTE  */}
    <span className=" italic">
      &quot;To lose patience is to lose the battle.&quot; - MK Gandhi
    </span>
    {/* BIOGRAPHY SCROLL SVG */}
    <motion.svg
      initial={{ opacity: 0.2, y: 0 }}
      animate={{ opacity: 1, y: "10px" }}
      transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      width={50}
      height={50}
    >
      <path
        d="M5 15C5 16.8565 5.73754 18.6371 7.05029 19.9498C8.36305 21.2626 10.1435 21.9999 12 21.9999C13.8565 21.9999 15.637 21.2626 16.9498 19.9498C18.2625 18.6371 19 16.8565 19 15V9C19 7.14348 18.2625 5.36305 16.9498 4.05029C15.637 2.73754 13.8565 2 12 2C10.1435 2 8.36305 2.73754 7.05029 4.05029C5.73754 5.36305 5 7.14348 5 9V15Z"
        stroke="currentColor"
        strokeWidth="1"
      ></path>
      <path d="M12 6V14" stroke="currentColor" strokeWidth="1"></path>
      <path d="M15 11L12 14L9 11" stroke="currentColor" strokeWidth="1"></path>
    </motion.svg>
  </div>
);

export const AboutSkills = ({
  id,
  className = "",
  gridClassName = "md:grid-cols-2",
}: SectionProps & { gridClassName?: string }) => {
  const skillRef = useRef(null);
  const isSkillRefInView = useInView(skillRef, { once: true });
  const groups = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    acc[skill.type] = [...(acc[skill.type] || []), skill];
    return acc;
  }, {});

  return (
    <div
      id={id}
      className={`flex flex-col gap-12 justify-start snap-start scroll-mt-8 ${className}`}
      ref={skillRef}
    >
      {/* SKILL TITLE  */}
      <motion.h2
        initial={{ x: "-100vw" }}
        animate={isSkillRefInView ? { x: 0 } : {}}
        // transition={{ delay: 0.2, duration: 0.4 }}
        className="font-bold text-2xl lg:text-3xl"
      >
        SKILLS
      </motion.h2>
      {/* CORE STACK */}
      <motion.div
        initial={{ x: "-100vw" }}
        animate={isSkillRefInView ? { x: 0 } : {}}
        className="flex flex-col gap-3"
      >
        <h3 className="text-lg lg:text-xl font-semibold">Core stack</h3>
        <div className="flex flex-wrap gap-3">
          {coreSkills.map((title) => (
            <button
              key={title}
              className="rounded-lg px-5 py-3 text-base lg:text-lg font-semibold cursor-pointer bg-ink text-paper hover:bg-ink-soft transition-colors flex items-center gap-2"
              about={title}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
              {title}
            </button>
          ))}
        </div>
      </motion.div>

      {/* SKILL LIST */}
      <motion.div
        initial={{ x: "-100vw" }}
        animate={isSkillRefInView ? { x: 0 } : {}}
        className={`grid grid-cols-1 gap-6 lg:text-2xl ${gridClassName}`}
      >
        {/* Group skills by type */}
        {Object.entries(groups).map(([type, skillsOfType]) => (
          <div key={type} className="mb-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted mb-3">
              {skillGroupLabels[type] ?? type}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skillsOfType.map((skill) => (
                <button
                  key={skill.title}
                  className="rounded px-3 py-1.5 text-sm lg:text-base cursor-pointer ring-2 ring-ink hover:bg-ink hover:text-paper transition-colors flex items-center gap-1.5"
                  about={skill.title}
                >
                  <span className="w-2 h-2 rounded-full bg-red-400"></span>
                  {skill.title}
                </button>
              ))}
            </div>
          </div>
        ))}
      </motion.div>

      {/* SKILL SCROLL SVG */}
      <motion.svg
        initial={{ opacity: 0.2, y: 0 }}
        animate={{ opacity: 1, y: "10px" }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        width={50}
        height={50}
      >
        <path
          d="M5 15C5 16.8565 5.73754 18.6371 7.05029 19.9498C8.36305 21.2626 10.1435 21.9999 12 21.9999C13.8565 21.9999 15.637 21.2626 16.9498 19.9498C18.2625 18.6371 19 16.8565 19 15V9C19 7.14348 18.2625 5.36305 16.9498 4.05029C15.637 2.73754 13.8565 2 12 2C10.1435 2 8.36305 2.73754 7.05029 4.05029C5.73754 5.36305 5 7.14348 5 9V15Z"
          stroke="currentColor"
          strokeWidth="1"
        ></path>
        <path d="M12 6V14" stroke="currentColor" strokeWidth="1"></path>
        <path d="M15 11L12 14L9 11" stroke="currentColor" strokeWidth="1"></path>
      </motion.svg>
    </div>
  );
};

export const AboutExperience = ({ id, className = "" }: SectionProps) => {
  const experienceRef = useRef(null);
  const isExperienceRefInView = useInView(experienceRef, { once: true });

  return (
    <div
      id={id}
      className={`flex flex-col gap-12 justify-start min-h-[calc(100vh-6rem)] shrink-0 snap-start scroll-mt-8 ${className}`}
      ref={experienceRef}
    >
      {/* EXPERIENCE TITLE  */}
      <motion.h2
        initial={{ x: "-100vw" }}
        animate={isExperienceRefInView ? { x: 0 } : {}}
        // transition={{ delay: 0.2, duration: 0.4 }}
        className="font-bold text-2xl lg:text-3xl"
      >
        EXPERIENCE
      </motion.h2>

      {/* EXPERIENCE LIST  */}
      <motion.div
        initial={{ x: "-100vw" }}
        animate={isExperienceRefInView ? { x: 0 } : {}}
      >
        <div className="container">
          {experiences.map((item, index) => {
            // One column (line on the left, cards on the right) on phones
            // and on lg+, where the text column is only half the screen.
            // Cards alternate around a centred line only at md, where
            // the column spans the full width.
            const onLeft = index % 2 === 0;
            const card = (
              <div className="flex-1 pl-4 pb-8 order-last md:flex-none md:w-1/3 md:pl-0 md:order-none lg:flex-1 lg:w-auto lg:pl-4 lg:order-last">
                {/* JOB TITLE (corner nearest the line stays square) */}
                <div
                  className={`bg-surface p-3 font-semibold rounded-b-lg rounded-tr-lg ${
                    onLeft
                      ? "md:rounded-tr-none md:rounded-tl-lg lg:rounded-tr-lg lg:rounded-tl-none"
                      : ""
                  }`}
                >
                  {item.title}
                  <span className="block text-sm font-normal text-muted">
                    {item.org}
                  </span>
                </div>
                {/* JOB DESCRIPTION */}
                <div className="p-3 text-sm lg:text-base italic">
                  {item.description}
                </div>
                {/* HIGHLIGHTS */}
                {item.highlights && (
                  <ul className="px-3 pl-7 list-disc space-y-1 text-sm lg:text-base marker:text-red-400">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}
                {/* TAGS */}
                {item.tags && (
                  <ul className="px-3 pt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded bg-black/80 text-white text-xs px-2 py-1"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
                {item.link && (
                  <Link
                    href={item.link.url}
                    className="inline-block mx-3 mt-3 text-sm font-semibold underline underline-offset-4 decoration-red-400 decoration-2 hover:decoration-ink"
                  >
                    {item.link.label} →
                  </Link>
                )}
                {/* JOB DATE */}
                <div className="p-3 text-accent text-sm font-semibold">
                  {item.date}
                </div>
                {/* JOB LOCATION */}
                <div className="p-3 w-fit rounded bg-surface text-sm font-semibold">
                  {item.location}
                </div>
              </div>
            );
            const spacer = (
              <div className="hidden md:block md:w-1/3 lg:hidden" />
            );
            return (
              /* EXPERIENCE LIST ITEM */
              <div
                key={`${item.org}-${item.title}`}
                className="flex md:justify-between lg:justify-start min-h-48 first:pt-8"
              >
                {onLeft ? card : spacer}
                {/* CENTER */}
                <div className="w-6 md:w-1/6 lg:w-6 shrink-0 flex justify-center order-first md:order-none lg:order-first">
                  {/* LINE */}
                  <div className="w-1 h-full bg-ink-soft rounded relative flex justify-center">
                    {/* LINE CIRCLE */}
                    <div className="-top-2 absolute w-5 h-5 rounded-full ring-4 ring-red-400 bg-surface"></div>
                  </div>
                </div>
                {onLeft ? spacer : card}
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export const AboutCta = ({ id, className = "" }: SectionProps) => (
  <div
    id={id}
    className={`flex flex-col gap-6 pb-12 snap-start scroll-mt-8 ${className}`}
  >
    <h2 className="font-bold text-2xl lg:text-3xl">LIKE WHAT YOU SEE?</h2>
    <p className="text-lg lg:text-xl">
      Have a look at what I&apos;ve built, or say hello.
    </p>
    <div className="flex flex-wrap gap-4">
      <Link
        href="/portfolio"
        className="px-4 py-2 rounded-lg ring-2 ring-ink bg-ink text-paper hover:bg-ink-soft hover:ring-ink-soft transition-colors"
      >
        view my work
      </Link>
      <Link
        href="/contact"
        className="px-4 py-2 rounded-lg ring-2 ring-ink hover:bg-ink hover:text-paper transition-colors"
      >
        contact me
      </Link>
    </div>
  </div>
);
