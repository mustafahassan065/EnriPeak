// Place next to the Service 07 page.tsx as layout.tsx
// Needs metadataBase: new URL("https://www.enripeak.com") in the root layout.
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Custom AI Assistant Development UK | EnriPeak",
  description: "Custom AI assistant development and system integration for UK businesses. Connect AI securely to your CRM, ERP and documents. Book a free discovery call.",
  keywords: "custom AI assistant development UK, AI integration services UK, AI CRM integration, AI ERP integration, enterprise AI assistant, connect AI to business systems, AI assistant for internal data".split(", "),
  alternates: { canonical: "./", languages: { "en-GB": "./" } },
  openGraph: {
    title: "Custom AI Assistant Development UK | EnriPeak",
    description: "Custom AI assistants and system integration for UK businesses. Book a free discovery call.",
    type: "website",
    locale: "en_GB",
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}