"use client";
// Who I am + how to reach me. Used in the About sidebar and on the contact page.
import { useCopyEmail } from "@/components/copyEmail";
import { Checked, Email, Github, Linkedin } from "@/components/icons";
import { CONTACT } from "@/constants";
import { FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type ProfileCardProps = {
  /** Show the email address as text next to the copy button. */
  showEmail?: boolean;
  /** Show the "say hello" link (pointless on the contact page itself). */
  showSayHello?: boolean;
  className?: string;
};

export const ProfileCard = ({
  showEmail = false,
  showSayHello = true,
  className = "",
}: ProfileCardProps) => {
  const { copied, copy } = useCopyEmail();
  return (
    <div className={`bg-surface rounded-xl p-6 flex flex-col gap-5 ${className}`}>
      <div className="flex items-center gap-4">
        <div className="relative w-16 h-16 shrink-0 rounded-full overflow-hidden ring-2 ring-ink bg-blue-100">
          <Image
            src="/hero.webp"
            alt=""
            fill
            sizes="64px"
            className="object-cover object-top"
          />
        </div>
        <div>
          <p className="font-bold text-xl">Pranjal Lakra</p>
          <p className="text-sm text-muted">Based in India · Remote</p>
        </div>
      </div>
      <div>
        <p className="font-semibold">QA Lead &amp; Frontend Developer</p>
        <p className="text-sm text-muted">at Zendr Business</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          about="copy"
          aria-label={showEmail ? undefined : "Copy email"}
          onClick={copy}
          className={
            showEmail
              ? "w-full sm:w-auto flex items-center gap-2 rounded-lg ring-2 ring-ink p-1 pr-4 hover:bg-ink hover:text-paper transition-colors"
              : undefined
          }
          data-test="contact-email-copy-button"
        >
          {copied ? <Checked /> : <Email />}
          {showEmail && <span className="text-sm">{CONTACT.email}</span>}
        </button>
        <Link
          href={CONTACT.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <Linkedin />
        </Link>
        <Link
          href={CONTACT.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <Github />
        </Link>
        <a
          about="resume"
          href={CONTACT.resume}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Résumé (PDF)"
          data-test="resume-link"
          className="bg-ink text-paper p-2 rounded-full"
        >
          <FileText className="w-6 h-6" aria-hidden />
        </a>
        {showSayHello && (
          <Link
            href="/contact"
            className="ml-auto px-4 py-2 rounded-lg ring-2 ring-ink bg-ink text-paper text-sm hover:bg-ink-soft hover:ring-ink-soft transition-colors"
          >
            say hello
          </Link>
        )}
      </div>
    </div>
  );
};
