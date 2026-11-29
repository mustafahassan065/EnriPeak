// Place next to the Service 08 page.tsx as layout.tsx
// Needs metadataBase: new URL("https://www.enripeak.com") in the root layout.
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "AI Document Processing UK | Data Extraction | EnriPeak",
  description: "AI document processing for UK businesses. Extract, classify and structure data from PDFs, invoices and forms. Book a free discovery call.",
  keywords: "AI document processing UK, intelligent document processing UK, AI invoice data extraction, document data extraction software, AI OCR, PDF data extraction AI, document classification AI".split(", "),
  alternates: { canonical: "./", languages: { "en-GB": "./" } },
  openGraph: {
    title: "AI Document Processing UK | Data Extraction | EnriPeak",
    description: "AI document processing for UK businesses. Book a free discovery call.",
    type: "website",
    locale: "en_GB",
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}