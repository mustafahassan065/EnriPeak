import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DiscoveryButton from "@/components/DiscoveryButton";
import { ArticleCard } from "@//components/insights/parts";
import { SITE_URL, getAllInsights } from "@/lib/insights";

const TITLE = "Insights & Ideas | Web Development and AI for UK Businesses | EnriPeak";
const DESC =
  "Practical guides on custom software, AI automation, AI chatbots and web portals, written for UK business owners by EnriPeak.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/insights` },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/insights`,
    title: TITLE,
    description: DESC,
    siteName: "EnriPeak",
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

export default function InsightsPage() {
  const all = getAllInsights();
  const [featured, ...rest] = all;

  const ld = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Insights & Ideas",
      description: DESC,
      url: `${SITE_URL}/insights`,
      isPartOf: { "@type": "WebSite", name: "EnriPeak", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Insights", item: `${SITE_URL}/insights` },
      ],
    },
  ]).replace(/</g, "\\u003c");

  return (
    <>
      <Navbar />
      <main className="bg-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />

        {/* HERO — dark band keeps the existing navbar readable */}
        <section className="bg-neutral-950 px-6 pb-20 pt-32 md:pb-28 md:pt-44">
          <div className="mx-auto max-w-7xl">
            <nav aria-label="Breadcrumb" className="text-xs text-neutral-400">
              <ol className="flex items-center gap-2">
                <li><Link href="/" className="transition-colors hover:text-white">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-neutral-200">Insights</li>
              </ol>
            </nav>
            <p className="mt-8 text-[11px] font-bold uppercase tracking-[.26em] text-neutral-400">EnriPeak Insights</p>
            <h1 className="mt-4 max-w-4xl font-heading text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-[1.03] tracking-tight text-white">
              Insights <span className="font-serif font-normal italic text-neutral-400">&amp;</span> Ideas
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-300">
              Clear, practical guidance on custom software, AI automation and web platforms for UK business owners. No jargon, no hype. Just what you need to make a good decision.
            </p>
          </div>
        </section>

        {/* FEATURED */}
        {featured && (
          <section className="px-6 pt-16 md:pt-20" aria-labelledby="featured-label">
            <div className="mx-auto max-w-7xl">
              <p id="featured-label" className="mb-6 text-[11px] font-bold uppercase tracking-[.26em] text-neutral-500">Featured article</p>
              <ArticleCard article={featured} featured />
            </div>
          </section>
        )}

        {/* GRID */}
        {rest.length > 0 && (
          <section className="px-6 py-16 md:py-20" aria-labelledby="latest-label">
            <div className="mx-auto max-w-7xl">
              <div className="flex items-end justify-between gap-4 border-b border-neutral-200 pb-5">
                <h2 id="latest-label" className="font-heading text-2xl font-extrabold tracking-tight text-neutral-950 md:text-3xl">Latest articles</h2>
                <span className="text-sm text-neutral-500">{all.length} articles</span>
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="px-6 pb-20">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-neutral-950 px-8 py-14 text-center md:px-16 md:py-20">
            <p className="text-[11px] font-bold uppercase tracking-[.26em] text-neutral-400">Let’s talk</p>
            <h2 className="mx-auto mt-4 max-w-2xl font-heading text-3xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
              Have a project or idea in mind?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-neutral-300">
              Tell us what you are trying to achieve. On a free discovery call we will give you honest, practical advice, whether or not we are the right team to build it.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <DiscoveryButton className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-200">
                Book a Free Discovery Call <ArrowUpRight size={18} />
              </DiscoveryButton>
              <Link href="/services" className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10">
                Explore our services <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}