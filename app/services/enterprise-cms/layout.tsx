
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Enterprise CMS & Portal Development UK | EnriPeak",
  description: "Custom CMS and portal development for UK teams. Structured content, approval workflows and role-based access across every site. Book a free discovery call.",
  keywords: "enterprise CMS development UK, custom CMS development, multi-site content management, portal development UK, client portal development, content approval workflow software".split(", "),
  alternates: { canonical: "./", languages: { "en-GB": "./" } },
  openGraph: {
    title: "Enterprise CMS & Portal Development UK | EnriPeak",
    description: "Custom CMS and portal development for UK teams. Book a free discovery call.",
    type: "website",
    locale: "en_GB",
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}