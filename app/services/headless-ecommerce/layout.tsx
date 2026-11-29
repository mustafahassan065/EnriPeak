// Place next to the Service 02 page.tsx as layout.tsx
// Needs metadataBase: new URL("https://www.enripeak.com") in the root layout.
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Headless Ecommerce Development UK | EnriPeak",
  description: "Headless and composable ecommerce development for UK brands. Fast storefronts on one central commerce engine. Book a free discovery call.",
  keywords: "headless ecommerce development UK, composable commerce UK, headless commerce agency, Next.js ecommerce development, custom ecommerce website development UK, ecommerce integration services".split(", "),
  alternates: { canonical: "./", languages: { "en-GB": "./" } },
  openGraph: {
    title: "Headless Ecommerce Development UK | EnriPeak",
    description: "Headless and composable ecommerce development for UK brands. Book a free discovery call.",
    type: "website",
    locale: "en_GB",
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}