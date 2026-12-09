"use client";

// About page: content on the left; on desktop a sticky sidebar with a profile
// card and section progress (styled like the experience timeline).
import {
  AboutBio,
  AboutCta,
  AboutExperience,
  AboutSkills,
} from "@/components/about/sections";
import { useCopyEmail } from "@/components/copyEmail";
import { Checked, Email, Github, Linkedin } from "@/components/icons";
import { CONTACT } from "@/constants";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useActiveSection } from "@/components/about/useActiveSection";

const SECTIONS = [
  { id: "about-me", label: "About me" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "next", label: "Get in touch" },
];

const ids = SECTIONS.map((s) => s.id);

const ProfileCard = () => {
  const { copied, copy } = useCopyEmail();
  return (
    <div className="bg-white rounded-xl p-6 flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <div className="relative w-16 h-16 shrink-0 rounded-full overflow-hidden ring-2 ring-black bg-blue-100">
          <Image
            src="/hero.png"
            alt=""
            fill
            sizes="64px"
            className="object-cover object-top"
          />
        </div>
        <div>
          <p className="font-bold text-xl">Pranjal Lakra</p>
          <p className="text-sm text-gray-600">Based in India · Remote</p>
        </div>
      </div>
      <div>
        <p className="font-semibold">QA Lead &amp; Frontend Developer</p>
        <p className="text-sm text-gray-600">at Zendr</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          about="copy"
          aria-label="Copy email"
          onClick={copy}
        >
          {copied ? <Checked /> : <Email color="white" />}
        </button>
        <Link
          href={CONTACT.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <Linkedin color="white" />
        </Link>
        <Link
          href={CONTACT.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <Github color="white" />
        </Link>
        <Link
          href="/contact"
          className="ml-auto px-4 py-2 rounded-lg ring-2 ring-black bg-black text-white text-sm hover:bg-gray-700 hover:ring-gray-700 transition-colors"
        >
          say hello
        </Link>
      </div>
    </div>
  );
};

/** Section list styled like the experience timeline: a line with dots. */
const SectionProgress = ({ active }: { active: string }) => {
  const activeIndex = ids.indexOf(active);
  return (
    <nav aria-label="Sections on this page" className="px-6">
      <ol className="relative flex flex-col gap-5">
        {/* LINE */}
        <span
          aria-hidden
          className="absolute left-[9px] top-2 bottom-2 w-1 rounded bg-gray-700/20"
        />
        <span
          aria-hidden
          className="absolute left-[9px] top-2 w-1 rounded bg-gray-700 transition-all duration-300"
          style={{
            height: `calc(${(activeIndex / (ids.length - 1)) * 100}% - 1rem)`,
          }}
        />
        {SECTIONS.map(({ id, label }, index) => {
          const isActive = id === active;
          const isPast = index < activeIndex;
          return (
            <li key={id} className="relative">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById(id)
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                aria-current={isActive ? "location" : undefined}
                className="flex items-center gap-4 group"
              >
                <span
                  className={`w-5 h-5 rounded-full ring-4 ring-red-400 transition-colors ${
                    isActive || isPast ? "bg-red-400" : "bg-white"
                  }`}
                />
                <span
                  className={`transition-colors ${
                    isActive
                      ? "font-semibold"
                      : "text-gray-600 group-hover:text-black"
                  }`}
                >
                  {label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

const AboutPage = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const active = useActiveSection(containerRef, ids);

  return (
    <motion.div
      className="h-full"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 0.5 }}
    >
      <div
        ref={containerRef}
        className="h-full overflow-y-auto scrollbar-hide snap-y snap-proximity scroll-smooth"
      >
        <div className="lg:flex lg:gap-12 xl:gap-20 px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48">
          {/* CONTENT */}
          <div className="py-4 sm:py-8 md:py-12 lg:py-16 flex flex-col gap-16 md:gap-24 lg:flex-1 min-w-0">
            <AboutBio id="about-me" />
            <AboutSkills id="skills" />
            <AboutExperience id="experience" />
            <AboutCta id="next" />
          </div>

          {/* SIDEBAR */}
          <aside className="hidden lg:block w-80 xl:w-96 shrink-0">
            <div className="sticky top-16 flex flex-col gap-10 pt-16">
              <ProfileCard />
              <SectionProgress active={active} />
            </div>
          </aside>
        </div>
      </div>
    </motion.div>
  );
};

export default AboutPage;
