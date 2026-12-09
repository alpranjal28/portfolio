"use client";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { Checked, Email } from "./icons";
import { CONTACT } from "@/constants";

/** Copies the contact email and reports the result with a toast. */
export const useCopyEmail = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      toast("Email copied to clipboard!");
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      toast(`Couldn't copy — my email is ${CONTACT.email}`);
    }
  };

  return { copied, copy };
};

export const CopyEmail = () => {
  const { copied, copy } = useCopyEmail();

  return (
    <button type="button" about="copy" aria-label="Copy email" onClick={copy}>
      {copied ? <Checked /> : <Email color="white" />}
    </button>
  );
};
