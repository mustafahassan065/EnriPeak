import type { MetadataRoute } from "next";

const BASE = "https://www.enripeak.com";

// Update a date only when that page's content really changes.
const entries: { path: string; lastModified: string }[] = [
  { path: "", lastModified: "2026-11-16" },
  // Services
  { path: "/services/custom-saas-web-application-development", lastModified: "2026-11-16" },
  { path: "/services/enterprise-cms", lastModified: "2026-11-16" },
  { path: "/services/headless-ecommerce", lastModified: "2026-11-16" },
  { path: "/services/website-redesign", lastModified: "2026-11-16" },
  { path: "/services/ai-agents-automation", lastModified: "2026-11-16" },
  { path: "/services/ai-chatbots", lastModified: "2026-11-16" },
  { path: "/services/custom-ai-assistants", lastModified: "2026-11-16" },
  { path: "/services/document-intelligence", lastModified: "2026-11-16" },
  // Company
  { path: "/about", lastModified: "2026-11-16" },
  { path: "/contact", lastModified: "2026-11-16" },
  // Case studies
  { path: "/projects", lastModified: "2026-11-16" },
  { path: "/projects/aethla-care", lastModified: "2026-11-16" },
  { path: "/projects/voicecontrol-ai", lastModified: "2026-11-16" },
  { path: "/projects/prime-epc", lastModified: "2026-11-16" },
  { path: "/projects/aethelles", lastModified: "2026-11-16" },
  { path: "/projects/spritzometro", lastModified: "2026-11-16" },
  { path: "/projects/manchester-certify", lastModified: "2026-11-16" },
  { path: "/projects/ep-fitness", lastModified: "2026-11-16" },
  { path: "/projects/seaglore", lastModified: "2026-11-16" },
  { path: "/projects/sevil-velsha", lastModified: "2026-11-16" },
  { path: "/projects/forex-trading", lastModified: "2026-11-16" },
  // Legal
  { path: "/privacy", lastModified: "2026-11-16" },
  { path: "/terms", lastModified: "2026-11-16" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return entries.map(({ path, lastModified }) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(lastModified),
  }));
}