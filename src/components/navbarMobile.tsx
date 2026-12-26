"use client";
import { useNavStore } from "@/store/navStore";
import { motion } from "framer-motion";
import { links } from "./navbar";
import Link from "next/link";
import { Github, Linkedin } from "./icons";
import { CopyEmail } from "./copyEmail";
import { CONTACT } from "@/constants";
import { SeasonalToggle } from "./seasonalParticles";
import { ThemeToggle } from "./themeToggle";

export const NavbarMobile = () => {
  const { isOpen, setIsOpen, toggle } = useNavStore();
  // The open menu is a black overlay in both themes, so the "X" is white.
  const lineColor = isOpen ? "bg-white" : "bg-ink";

  const topVariants = {
    closed: {
      rotate: 0,
    },
    opened: {
      rotate: 45,
    },
  };

  const centerVariants = {
    closed: {
      opacity: 1,
    },
    opened: {
      opacity: 0,
    },
  };

  const bottomVariants = {
    closed: {
      rotate: 0,
    },
    opened: {
      rotate: -45,
    },
  };

  const listVariants = {
    closed: {
      x: "100vw",
    },
    opened: {
      x: 0,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2,
      },
    },
  };

  const listItemVariants = {
    closed: {
      x: -10,
      opacity: 0,
    },
    opened: {
      x: 0,
      opacity: 1,
    },
  };

  return (
    <div className="md:hidden z-50 flex items-center gap-4">
      <ThemeToggle />
      {/* HAMBURGER MENU BUTTON */}
      <button
        className="w-10 h-8 flex flex-col justify-between z-50 relative mr-4"
        onClick={toggle}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
      >
        <motion.div
          variants={topVariants}
          animate={isOpen ? "opened" : "closed"}
          className={`w-10 h-1 rounded origin-left transition-colors ${lineColor}`}
        ></motion.div>
        <motion.div
          variants={centerVariants}
          animate={isOpen ? "opened" : "closed"}
          className={`w-10 h-1 rounded transition-colors ${lineColor}`}
        ></motion.div>
        <motion.div
          variants={bottomVariants}
          animate={isOpen ? "opened" : "closed"}
          className={`w-10 h-1 rounded origin-left transition-colors ${lineColor}`}
        ></motion.div>
      </button>

      {/* MENU LIST */}
      {isOpen && (
        <motion.div
          id="mobile-menu"
          variants={listVariants}
          initial="closed"
          animate="opened"
          className="absolute top-0 left-0 w-screen h-screen bg-black text-white flex flex-col items-center justify-center gap-8 text-4xl z-40"
        >
          {links.map((link) => (
            <motion.div
              variants={listItemVariants}
              className=""
              key={link.title}
              onClick={() => setTimeout(() => setIsOpen(false), 450)} // Close menu after clicking a link
            >
              <Link href={link.url}>{link.title}</Link>
            </motion.div>
          ))}
          <motion.div
            variants={listItemVariants}
            className=" flex flex-row space-x-4 items-center"
          >
            <Link
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </Link>
            <Link
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </Link>
            <CopyEmail />
            <SeasonalToggle className="relative bg-ink text-paper" iconSize={24} />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};
