import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowRight, ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DiscoveryButton from "@/components/DiscoveryButton";
import CoverImage from "@//components/insights/CoverImage";
import { ArticleCard, BlockRenderer, RichText } from "@//components/insights/parts";
import {
  SITE_URL,
  formatDate,
  getAllInsights,
  getInsightBySlug,
  getReadingTime,
  getRelatedInsights,
  getToc,
} from "@/lib/insights";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllInsights().map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getInsightBySlug(slug);
  if (!a) return {};

  const url = `${SITE_URL}/insights/${a.slug}`;
  const image = `${SITE_URL}${a.cover.src}`;

  return {
    title: { absolute: a.seoTitle },
    description: a.metaDescription,
    keywords: a.keywords,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      url,
      title: a.seoTitle,
      description: a.metaDescription,
      siteName: "EnriPeak",
      locale: "en_GB",
      publishedTime: a.date,
      modifiedTime: a.updated ?? a.date,
      section: a.category,
      images: [{ url: image, alt: a.cover.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: a.seoTitle,
      description: a.metaDescription,
      images: [image],
    },
  };
}

export default async function InsightArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getInsightBySlug(slug);
  if (!a) notFound();

  const url = `${SITE_URL}/insights/${a.slug}`;
  const minutes = getReadingTime(a);
  const toc = getToc(a);
  const related = getRelatedInsights(a.slug, 3);
  const showToc = toc.length >= 4;

  const ld = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.metaDescription,
      image: [`${SITE_URL}${a.cover.src}`],
      datePublished: a.date,
      dateModified: a.updated ?? a.date,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      author: { "@type": "Organization", name: "EnriPeak", url: SITE_URL },
      publisher: { "@type": "Organization", name: "EnriPeak", url: SITE_URL },
      articleSection: a.category,
      inLanguage: "en-GB",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Insights", item: `${SITE_URL}/insights` },
        { "@type": "ListItem", position: 3, name: a.title, item: url },
      ],
    },
    ...(a.faqs.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: a.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "") },
            })),
          },
        ]
      : []),
  ]).replace(/</g, "\\u003c");

  return (
    <>
      <Navbar />
      <main className="bg-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />

        {/* HERO */}
        <header className="bg-neutral-950 px-6 pb-24 pt-32 md:pb-32 md:pt-40">
          <div className="mx-auto max-w-4xl">
            <nav aria-label="Breadcrumb" className="text-xs text-neutral-400">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className="transition-colors hover:text-white">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/insights" className="transition-colors hover:text-white">Insights</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="max-w-[220px] truncate text-neutral-200 sm:max-w-none">{a.category}</li>
              </ol>
            </nav>
            <span className="mt-8 inline-block rounded-full border border-neutral-600 px-3 py-1 text-[11px] font-bold uppercase tracking-[.18em] text-neutral-300">{a.category}</span>
            <h1 className="mt-5 font-heading text-[clamp(2rem,5vw,3.6rem)] font-extrabold leading-[1.08] tracking-tight text-white">{a.title}</h1>
            <p className="mt-6 text-lg leading-8 text-neutral-300">{a.intro}</p>
            <p className="mt-8 text-sm text-neutral-400">
              By EnriPeak · <time dateTime={a.date}>{formatDate(a.date)}</time>
              {a.updated && <> · Updated <time dateTime={a.updated}>{formatDate(a.updated)}</time></>}
              {" "}· {minutes} min read
            </p>
          </div>
        </header>

        {/* COVER */}
        <div className="px-6">
          <div className="relative mx-auto -mt-14 aspect-[16/8] max-w-5xl overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-200 shadow-xl md:-mt-20">
            <CoverImage src={a.cover.src} alt={a.cover.alt} priority className="absolute inset-0 h-full w-full" />
          </div>
        </div>

        {/* BODY */}
        <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-8 pt-14 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
          {showToc ? (
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <nav aria-label="Table of contents" className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                <p className="text-[11px] font-bold uppercase tracking-[.22em] text-neutral-500">In this article</p>
                <ol className="mt-4 space-y-2.5 text-sm leading-5">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="text-neutral-600 transition-colors hover:text-neutral-950">{t.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
          ) : (
            <div className="hidden lg:block" />
          )}

          <article className="min-w-0 max-w-3xl">
            <div className="-mt-5">
              {a.blocks.map((b, i) => (
                <BlockRenderer key={i} block={b} />
              ))}
            </div>

            {/* FAQ */}
            {a.faqs.length > 0 && (
              <section id="faq" aria-labelledby="faq-heading" className="mt-16 scroll-mt-28">
                <h2 id="faq-heading" className="font-heading text-2xl font-extrabold tracking-tight text-neutral-950 md:text-3xl">Frequently asked questions</h2>
                <div className="mt-6 space-y-3">
                  {a.faqs.map((f) => (
                    <details key={f.q} className="group rounded-2xl border border-neutral-200 bg-white p-5 open:bg-neutral-50">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                        <h3 className="font-heading text-base font-bold text-neutral-950">{f.q}</h3>
                        <ChevronDown size={18} className="shrink-0 text-neutral-500 transition-transform group-open:rotate-180" />
                      </summary>
                      <p className="mt-3 text-[16px] leading-7 text-neutral-700"><RichText text={f.a} /></p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* SERVICE CTA */}
            <section className="mt-16 rounded-3xl bg-neutral-950 p-8 md:p-10" aria-label="Discuss your project">
              <p className="text-[11px] font-bold uppercase tracking-[.24em] text-neutral-400">Next step</p>
              <h2 className="mt-3 font-heading text-2xl font-extrabold leading-tight text-white md:text-3xl">{a.ctaTitle}</h2>
              <p className="mt-4 leading-7 text-neutral-300">{a.ctaText}</p>
              <div className="mt-6 flex flex-wrap gap-4">
                <DiscoveryButton className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-200">
                  Book a Free Discovery Call <ArrowUpRight size={18} />
                </DiscoveryButton>
              </div>
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-[.2em] text-neutral-500">Related services</p>
                <ul className="mt-3 space-y-2">
                  {a.services.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="inline-flex items-center gap-2 text-sm font-medium text-neutral-200 transition-colors hover:text-white">
                        {s.label} <ArrowRight size={14} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </article>
        </div>

        {/* RELATED */}
        {related.length > 0 && (
          <section className="mt-12 bg-neutral-100 px-6 py-16 md:py-20" aria-labelledby="related-heading">
            <div className="mx-auto max-w-7xl">
              <div className="flex items-end justify-between gap-4">
                <h2 id="related-heading" className="font-heading text-2xl font-extrabold tracking-tight text-neutral-950 md:text-3xl">Keep reading</h2>
                <Link href="/insights" className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 hover:underline">
                  All articles <ArrowRight size={14} />
                </Link>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => (
                  <ArticleCard key={r.slug} article={r} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}