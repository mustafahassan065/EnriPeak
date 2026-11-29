// Place next to page.tsx for Service 01 as layout.tsx
// Needs metadataBase: new URL("https://www.enripeak.com") in the root layout.
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Custom Web Application Development UK | EnriPeak",
  description: "Custom SaaS, client portal and web application development for UK businesses. Replace disconnected tools with one secure system. Book a free discovery call.",
  keywords: "custom web application development UK, SaaS development UK, bespoke software development, client portal development, web application development company UK, custom business software".split(", "),
  alternates: { canonical: "./", languages: { "en-GB": "./" } },
  openGraph: {
    title: "Custom Web Application Development UK | EnriPeak",
    description: "Custom SaaS, client portal and web application development for UK businesses. Book a free discovery call.",
    type: "website",
    locale: "en_GB",
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}