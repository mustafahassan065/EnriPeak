// Place next to the Service 05 page.tsx as layout.tsx
// Needs metadataBase: new URL("https://www.enripeak.com") in the root layout.
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "AI Automation Agency UK | AI Agents & Workflows | EnriPeak",
  description: "AI automation agency for UK businesses. Custom AI agents and workflow automation that complete multi-step tasks with human approval. Book a free discovery call.",
  keywords: "AI automation agency UK, AI agent development UK, AI workflow automation, business process automation UK, AI automation services UK, AI automation for SMEs, custom AI agents for businesses".split(", "),
  alternates: { canonical: "./", languages: { "en-GB": "./" } },
  openGraph: {
    title: "AI Automation Agency UK | AI Agents & Workflows | EnriPeak",
    description: "AI agent development and workflow automation for UK businesses. Book a free discovery call.",
    type: "website",
    locale: "en_GB",
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}