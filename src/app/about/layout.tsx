import type { Metadata } from "next";
import { baseOpenGraph } from "../sharedMetadata";

const description =
  "From plant biotechnology to QA and frontend development — Pranjal Lakra's story, skills and experience.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { ...baseOpenGraph, url: "/about", title: "About | Pranjal Lakra", description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
