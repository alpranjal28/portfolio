"use client";
// Who I am + how to reach me. Used in the About sidebar and on the contact page.
import { useCopyEmail } from "@/components/copyEmail";
import { Checked, Email, Github, Linkedin } from "@/components/icons";
import { CONTACT } from "@/constants";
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
    <div className={`bg-white rounded-xl p-6 flex flex-col gap-5 ${className}`}>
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
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          about="copy"
          aria-label={showEmail ? undefined : "Copy email"}
          onClick={copy}
          className={
            showEmail
              ? "w-full sm:w-auto flex items-center gap-2 rounded-lg ring-2 ring-black p-1 pr-4 hover:bg-black hover:text-white transition-colors"
              : undefined
          }
          data-test="contact-email-copy-button"
        >
          {copied ? <Checked /> : <Email color="white" />}
          {showEmail && <span className="text-sm">{CONTACT.email}</span>}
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
        {showSayHello && (
          <Link
            href="/contact"
            className="ml-auto px-4 py-2 rounded-lg ring-2 ring-black bg-black text-white text-sm hover:bg-gray-700 hover:ring-gray-700 transition-colors"
          >
            say hello
          </Link>
        )}
      </div>
    </div>
  );
};
