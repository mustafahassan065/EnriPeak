// Place next to the Service 04 page.tsx as layout.tsx
// Needs metadataBase: new URL("https://www.enripeak.com") in the root layout.
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Website Redesign & Performance Optimisation UK | EnriPeak",
  description: "Website redesign and performance optimisation for UK businesses. Modern, mobile-first design with faster load times and a Core Web Vitals focus. Book a free call.",
  keywords: "website redesign services UK, website performance optimisation, Core Web Vitals optimisation, website speed optimisation UK, responsive website redesign, mobile-first web design".split(", "),
  alternates: { canonical: "./", languages: { "en-GB": "./" } },
  openGraph: {
    title: "Website Redesign & Performance Optimisation UK | EnriPeak",
    description: "Website redesign and performance optimisation for UK businesses. Book a free discovery call.",
    type: "website",
    locale: "en_GB",
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}