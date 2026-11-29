// Place next to the Service 06 page.tsx as layout.tsx
// Needs metadataBase: new URL("https://www.enripeak.com") in the root layout.
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "AI Chatbot Development UK | EnriPeak",
  description: "AI chatbot development for UK businesses. Context-aware assistants that answer from your approved content and hand over to a person when needed. Free discovery call.",
  keywords: "AI chatbot development UK, custom AI chatbot for business, conversational AI UK, AI customer support chatbot, knowledge base chatbot, AI chatbot agency UK".split(", "),
  alternates: { canonical: "./", languages: { "en-GB": "./" } },
  openGraph: {
    title: "AI Chatbot Development UK | EnriPeak",
    description: "AI chatbot development for UK businesses. Book a free discovery call.",
    type: "website",
    locale: "en_GB",
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}