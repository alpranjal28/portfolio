import type { Metadata } from "next";
import { baseOpenGraph } from "../sharedMetadata";

const description =
  "Projects by Pranjal Lakra: a real-time collaborative drawing app, e-commerce and booking apps, and more.";

export const metadata: Metadata = {
  title: "Portfolio",
  description,
  alternates: { canonical: "/portfolio" },
  openGraph: { ...baseOpenGraph, url: "/portfolio", title: "Portfolio | Pranjal Lakra", description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
