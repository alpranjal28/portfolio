"use client";

// Contact page: profile card and reply expectations on the left; the form
// (with optional topic chips) on the right, replaced by a thank-you card once
// sent.
import { ProfileCard } from "@/components/profileCard";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

const HEADING = "Say hello!!";

const TOPICS = [
  "Job opportunity",
  "Freelance project",
  "QA / testing help",
  "Just saying hi",
];

const inputClass =
  "w-full rounded-lg bg-white/60 ring-2 ring-black/10 focus:ring-black outline-none p-3 transition-shadow placeholder:text-gray-500";

/** Current time in India, rendered only in the browser (static export). */
const LocalTime = () => {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata",
      }).format(new Date());
    setTime(format());
    const timer = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(timer);
  }, []);
  if (!time) return null;
  return (
    <span>
      {" "}
      · It&apos;s <span className="font-semibold">{time}</span> for me in
      India
    </span>
  );
};

const ContactPage = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [topic, setTopic] = useState<string | null>(null);
  const [senderName, setSenderName] = useState("");
  const reduceMotion = useReducedMotion();

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("user_name") ?? "").trim();

    // Honeypot: real visitors never see or fill this field.
    if (data.get("website")) {
      setSenderName(name);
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
      setSenderName(name);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const startOver = () => {
    setTopic(null);
    setSenderName("");
    setStatus("idle");
  };

  return (
    <motion.div
      className="h-full"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 0.5 }}
    >
      <div className="h-full overflow-y-auto scrollbar-hide flex flex-col lg:flex-row gap-12 lg:gap-16 py-8 lg:py-0 px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48">
        {/* LEFT: who I am and what to expect */}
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
            message.
          </p>
          <ProfileCard showEmail showSayHello={false} className="max-w-md" />
          <p className="flex items-center gap-2 text-gray-700">
            <span className="w-2 h-2 shrink-0 rounded-full bg-red-400" />
            <span>
              I usually reply within a day or two
              <LocalTime />
            </span>
          </p>
        </section>

        {/* RIGHT: form, or the thank-you card once sent */}
        <section className="lg:w-1/2 flex items-center justify-center pb-8 lg:pb-0">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="thanks"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                role="status"
                className="w-full max-w-lg flex flex-col gap-5 bg-white rounded-xl p-6 md:p-8"
                data-test="contact-success"
              >
                <h2 className="font-bold text-2xl lg:text-3xl uppercase">
                  {senderName ? `Thanks, ${senderName}!` : "Thanks!"}
                </h2>
                <p className="text-lg">
                  Your message is on its way. I&apos;ll get back to you soon.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/portfolio"
                    className="px-4 py-2 rounded-lg ring-2 ring-black bg-black text-white hover:bg-gray-700 hover:ring-gray-700 transition-colors"
                  >
                    see my work meanwhile
                  </Link>
                  <button
                    type="button"
                    onClick={startOver}
                    className="px-4 py-2 rounded-lg ring-2 ring-black hover:bg-black hover:text-white transition-colors"
                  >
                    send another
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                onSubmit={sendEmail}
                className="w-full max-w-lg flex flex-col gap-4 bg-white rounded-xl p-6 md:p-8"
                data-test="contact-form"
              >
                <h2 className="font-bold text-2xl lg:text-3xl uppercase">
                  Get in touch
                </h2>

                {/* TOPIC CHIPS */}
                <fieldset className="flex flex-col gap-2">
                  <legend className="text-sm font-semibold mb-2">
                    What&apos;s it about?{" "}
                    <span className="font-normal text-gray-600">(optional)</span>
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((t) => {
                      const selected = topic === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setTopic(selected ? null : t)}
                          className={`rounded px-3 py-1.5 text-sm ring-2 ring-black transition-colors flex items-center gap-1.5 ${
                            selected
                              ? "bg-black text-white"
                              : "hover:bg-black hover:text-white"
                          }`}
                        >
                          <span className="w-2 h-2 rounded-full bg-red-400" />
                          {t}
                        </button>
                      );
                    })}
                  </div>
                  {/* Sent to EmailJS as {{topic}} */}
                  <input type="hidden" name="topic" value={topic ?? "General"} />
                </fieldset>

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold">
                    Name{" "}
                    <span className="font-normal text-gray-600">(optional)</span>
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
                  {status === "error" && (
                    <p className="text-red-600">
                      Something went wrong. Please try again or email me
                      directly.
                    </p>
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
              </motion.form>
            )}
          </AnimatePresence>
        </section>
      </div>
    </motion.div>
  );
};

export default ContactPage;
