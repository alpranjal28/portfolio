import type { Metadata } from "next";

// Next.js replaces (not merges) `openGraph` in nested routes, so every route
// spreads this base to keep the shared fields.
export const baseOpenGraph: NonNullable<Metadata["openGraph"]> = {
  type: "website",
  siteName: "Pranjal Lakra",
  locale: "en_US",
  images: [
    {
      url: "/og.png",
      width: 1200,
      height: 630,
      alt: "Pranjal Lakra — QA Lead & Frontend Developer",
    },
  ],
};
