"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Checked, Email, Github, Linkedin } from "@/components/icons";
import { useCopyEmail } from "@/components/copyEmail";
import { CONTACT } from "@/constants";

type Status = "idle" | "sending" | "success" | "error";

const HEADING = "Say hello!!";

const inputClass =
  "w-full rounded-lg bg-white/60 ring-2 ring-black/10 focus:ring-black outline-none p-3 transition-shadow placeholder:text-gray-500";

const ContactPage = () => {
  const [status, setStatus] = useState<Status>("idle");
  const { copied, copy } = useCopyEmail();
  const reduceMotion = useReducedMotion();
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    clearTimeout(resetTimer.current);

    // Honeypot: real visitors never see or fill this field.
    if (new FormData(form).get("website")) {
      form.reset();
      setStatus("success");
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_SERVICE_EMAIL_ID;
    const templateId = process.env.NEXT_PUBLIC_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS environment variables are missing.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      form.reset();
      setStatus("success");
      resetTimer.current = setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
    }
  };

  return (
    <motion.div
      className="h-full"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 0.5 }}
    >
      <div className="h-full overflow-y-auto scrollbar-hide flex flex-col lg:flex-row gap-12 lg:gap-16 py-8 lg:py-0 px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48">
        {/* TEXT CONTAINER */}
        <section className="lg:w-1/2 flex flex-col justify-center gap-6">
          <h1
            className="text-6xl md:text-8xl font-bold tracking-wider"
            aria-label={HEADING}
          >
            {HEADING.split("").map((letter, index) => (
              <motion.span
                key={index}
                aria-hidden
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.3, delay: 0.5 + index * 0.08 }
                }
              >
                {letter}
              </motion.span>
            ))}
          </h1>
          <p className="text-lg lg:text-xl max-w-xl">
            Got a project, a role, or just want to talk code? Drop me a
            message and I&apos;ll get back to you soon.
          </p>

          {/* DIRECT LINKS */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              about="copy"
              onClick={copy}
              className="flex items-center gap-2 rounded-lg ring-2 ring-black p-1 pr-4 hover:bg-black hover:text-white transition-colors"
              data-test="contact-email-copy-button"
            >
              {copied ? <Checked /> : <Email color="white" />}
              <span className="text-sm md:text-base">{CONTACT.email}</span>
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
          </div>
        </section>

        {/* FORM CONTAINER */}
        <section className="lg:w-1/2 flex items-center justify-center pb-8 lg:pb-0">
          <form
            onSubmit={sendEmail}
            className="w-full max-w-lg flex flex-col gap-4 bg-white rounded-xl p-6 md:p-8"
            data-test="contact-form"
          >
            <h2 className="font-bold text-2xl lg:text-3xl uppercase">
              Get in touch
            </h2>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold">
                Name <span className="font-normal text-gray-600">(optional)</span>
              </span>
              <input
                type="text"
                name="user_name"
                autoComplete="name"
                placeholder="Your name"
                className={inputClass}
                data-test="contact-name-input"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold">Email</span>
              <input
                type="email"
                name="user_email"
                autoComplete="email"
                placeholder="Your email"
                className={inputClass}
                required
                data-test="contact-email-input"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold">Message</span>
              <textarea
                name="user_message"
                rows={4}
                placeholder="Your message"
                className={`${inputClass} resize-none`}
                required
                data-test="contact-message-input"
              />
            </label>

            {/* Honeypot for bots — hidden from people and screen readers */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            <div aria-live="polite" className="text-sm font-semibold empty:-mb-4">
              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-700"
                >
                  Message sent successfully! Talk soon.
                </motion.p>
              )}
              {status === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-600"
                >
                  Something went wrong. Please try again or email me
                  directly.
                </motion.p>
              )}
            </div>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.98 }}
              disabled={status === "sending"}
              className="px-4 py-3 rounded-lg ring-2 ring-black bg-black text-white hover:bg-gray-700 hover:ring-gray-700 transition-colors disabled:opacity-60 disabled:cursor-wait"
            >
              {status === "sending" ? "sending…" : "send message"}
            </motion.button>
          </form>
        </section>
      </div>
    </motion.div>
  );
};

export default ContactPage;
