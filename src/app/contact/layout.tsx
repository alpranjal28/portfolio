import type { Metadata } from "next";
import { baseOpenGraph } from "../sharedMetadata";

const description =
  "Get in touch with Pranjal Lakra about a project, a role, or just to talk code.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { ...baseOpenGraph, url: "/contact", title: "Contact | Pranjal Lakra", description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
