"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const MESSAGES = [
  {
    title: "Lost?",
    text: "Looks like you took a wrong turn. Even the best explorers get lost sometimes.",
  },
  {
    title: "Nothing here…",
    text: "This page went out for coffee and never came back.",
  },
  {
    title: "Oops!",
    text: "You've found a page that doesn't exist. Impressive, honestly.",
  },
];

// Picked on the client: the site is statically exported, so a server-side
// pick would be frozen at build time. Cached so every render agrees.
let pickedIndex: number | undefined;
const pickIndex = () =>
  (pickedIndex ??= Math.floor(Math.random() * MESSAGES.length));
const noSubscription = () => () => {};

export default function NotFound() {
  const index = useSyncExternalStore(noSubscription, pickIndex, () => null);

  const message = index === null ? null : MESSAGES[index];

  return (
    <div className="h-full flex flex-col items-center justify-center gap-6 px-4 text-center">
      <p className="text-xl font-semibold tracking-widest text-gray-600">404</p>
      <div
        className={`flex flex-col gap-4 transition-opacity duration-300 ${
          message ? "opacity-100" : "opacity-0"
        }`}
      >
        <h1 className="text-6xl md:text-8xl font-bold">
          {message?.title ?? " "}
        </h1>
        <p className="text-xl md:text-2xl max-w-xl">
          {message?.text ?? " "}
        </p>
      </div>
      <Link
        href="/"
        className="px-4 py-2 rounded-lg ring-2 ring-black bg-black text-white"
      >
        take me home
      </Link>
    </div>
  );
}
