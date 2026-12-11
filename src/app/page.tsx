"use client";

// Home: role-first headline, a short intro, the core stack as chips, and a
// "latest work" teaser (the featured project). The portrait shrinks on phones
// so the headline stays above the fold.
import { CONTACT, coreSkills, featuredProject } from "@/constants";
import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Homepage() {
  return (
    <motion.div
      className="h-full overflow-y-auto scrollbar-hide"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col lg:flex-row min-h-full px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48 gap-4 lg:gap-12">
        {/* IMAGE CONTAINER */}
        <div className="lg:w-1/2 flex items-center justify-center pt-4 lg:pt-0">
          <Image
            src="/hero.webp"
            alt="Illustrated portrait of Pranjal"
            width={616}
            height={768}
            priority
            sizes="(min-width: 1024px) 40vw, 50vw"
            className="w-auto h-48 sm:h-64 lg:h-auto lg:max-h-[75vh] object-contain"
          />
        </div>

        {/* TEXT CONTAINER */}
        <div className="lg:w-1/2 flex flex-col gap-6 lg:gap-4 2xl:gap-8 justify-center pb-8 lg:py-4 2xl:py-8">
          <div className="flex flex-col gap-4">
            <h1 className="text-4xl md:text-5xl 2xl:text-6xl font-semibold">
              {/* One string: a lone {" "} text node gets dropped from the
                  accessible name when the line wraps here ("tobreak"). */}
              {"I build web apps, then try hard to "}
              <span className="whitespace-nowrap underline decoration-wavy decoration-red-400 decoration-2 underline-offset-[0.2em]">
                break them
              </span>.
            </h1>
            <p className="text-lg md:text-xl font-medium flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" aria-hidden />
              QA Lead &amp; Frontend Developer at Zendr Business
            </p>
          </div>

          <p className="md:text-xl lg:text-lg 2xl:text-xl">
            Hi, I&apos;m Pranjal. I build the Next.js dashboard at Zendr Business and lead
            its QA, from test strategy to a 400+ case Playwright suite. I came to
            code from science, so I treat every feature like an experiment: test
            it, measure it, and trust the data.
          </p>

          {/* CORE STACK */}
          <ul className="flex flex-wrap gap-2" aria-label="Core stack">
            {coreSkills.map((title) => (
              <li key={title}>
                <button
                  type="button"
                  about={title}
                  className="rounded-lg px-3 py-1.5 text-sm 2xl:text-base font-semibold bg-ink text-paper hover:bg-ink-soft transition-colors"
                >
                  {title}
                </button>
              </li>
            ))}
          </ul>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-3">
            <Link
              href="/portfolio"
              className="px-3.5 py-2 rounded-lg ring-2 ring-ink bg-ink text-paper hover:bg-ink-soft hover:ring-ink-soft transition-colors"
            >
              view my work
            </Link>
            <Link
              href="/about"
              className="px-3.5 py-2 rounded-lg ring-2 ring-ink hover:bg-ink hover:text-paper transition-colors"
            >
              about me
            </Link>
            <Link
              href="/contact"
              className="px-3.5 py-2 rounded-lg ring-2 ring-ink hover:bg-ink hover:text-paper transition-colors"
            >
              contact me
            </Link>
            <a
              about="resume"
              href={CONTACT.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg ring-2 ring-ink hover:bg-ink hover:text-paper transition-colors flex items-center gap-2"
              data-test="resume-link"
            >
              <FileText className="w-4 h-4" aria-hidden />
              résumé
            </a>
          </div>

          {/* LATEST WORK */}
          <Link
            href="/portfolio"
            data-test="latest-work"
            className="group self-start max-w-md flex items-center gap-4 rounded-lg bg-surface p-2 pr-4 hover:shadow-lg transition-shadow"
          >
            <span className="relative shrink-0 w-24 aspect-[16/10] rounded bg-gradient-to-br from-blue-300 to-violet-300 overflow-hidden">
              <Image
                src={
                  featuredProject.thumb ??
                  featuredProject.img.replace(
                    "/image/upload/",
                    "/image/upload/f_auto,q_auto,c_limit,w_300/"
                  )
                }
                alt=""
                fill
                sizes="96px"
                className="object-contain p-1"
              />
            </span>
            <span className="flex flex-col text-sm">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                latest work
              </span>
              <span className="font-semibold">{featuredProject.title}</span>
              <span className="text-muted-strong">
                A real-time whiteboard with 114 Playwright tests
              </span>
            </span>
            <ArrowRight
              size={18}
              aria-hidden
              className="shrink-0 group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
