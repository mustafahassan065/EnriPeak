import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CoverImage from "././CoverImage";
import { formatDate, getReadingTime, slugify, type Block, type Insight } from "@/lib/insights";

/* ---------- Inline text: [label](url) and **bold** ---------- */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const cls =
            "font-medium text-neutral-900 underline decoration-neutral-400 underline-offset-4 transition-colors hover:decoration-neutral-900";
          return href.startsWith("/") ? (
            <Link key={i} href={href} className={cls}>{label}</Link>
          ) : (
            <a key={i} href={href} className={cls} target="_blank" rel="noopener noreferrer">{label}</a>
          );
        }
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i} className="font-semibold text-neutral-900">{bold[1]}</strong>;
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/* ---------- Article body blocks ---------- */
export function BlockRenderer({ block }: { block: Block }): ReactNode {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={slugify(block.text)} className="mt-14 scroll-mt-28 font-heading text-2xl font-extrabold tracking-tight text-neutral-950 md:text-3xl">
          {block.text}
        </h2>
      );
    case "h3":
      return <h3 className="mt-8 font-heading text-lg font-bold text-neutral-900 md:text-xl">{block.text}</h3>;
    case "p":
      return <p className="mt-5 text-[17px] leading-8 text-neutral-700"><RichText text={block.text} /></p>;
    case "ul":
      return (
        <ul className="mt-5 space-y-3 text-[17px] leading-8 text-neutral-700">
          {block.items.map((it, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-[14px] h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-900" aria-hidden="true" />
              <span><RichText text={it} /></span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-5 space-y-3 text-[17px] leading-8 text-neutral-700">
          {block.items.map((it, i) => (
            <li key={i} className="flex gap-4">
              <span className="mt-1.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-neutral-900 text-xs font-bold text-white" aria-hidden="true">{i + 1}</span>
              <span><RichText text={it} /></span>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-neutral-200">
          <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="bg-neutral-900 text-white">
                {block.head.map((h, i) => (
                  <th key={i} scope="col" className="px-5 py-3.5 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className={r % 2 ? "bg-neutral-50" : "bg-white"}>
                  {row.map((cell, c) => (
                    c === 0 ? (
                      <th key={c} scope="row" className="px-5 py-3.5 align-top font-semibold text-neutral-900">{cell}</th>
                    ) : (
                      <td key={c} className="px-5 py-3.5 align-top text-neutral-700">{cell}</td>
                    )
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "quote":
      return (
        <blockquote className="mt-10 border-l-4 border-neutral-900 pl-6 font-serif text-2xl italic leading-snug text-neutral-900">
          {block.text}
        </blockquote>
      );
    case "callout":
      return (
        <aside className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-100 p-6">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-neutral-500">{block.title}</p>
          <p className="mt-2 text-[16px] leading-7 text-neutral-700"><RichText text={block.text} /></p>
        </aside>
      );
  }
}

/* ---------- Article card ---------- */
export function ArticleCard({ article, featured = false }: { article: Insight; featured?: boolean }) {
  const href = `/insights/${article.slug}`;
  const minutes = getReadingTime(article);

  if (featured) {
    return (
      <Link href={href} className="group grid overflow-hidden rounded-3xl border border-neutral-200 bg-white transition-shadow hover:shadow-xl lg:grid-cols-[1.1fr_.9fr]">
        <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200 lg:aspect-auto lg:min-h-[380px]">
          <CoverImage src={article.cover.src} alt={article.cover.alt} priority className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.03]" />
        </div>
        <div className="flex flex-col justify-center p-8 md:p-12">
          <span className="w-fit rounded-full bg-neutral-900 px-3 py-1 text-[11px] font-bold uppercase tracking-[.16em] text-white">{article.category}</span>
          <h2 className="mt-5 font-heading text-2xl font-extrabold leading-tight tracking-tight text-neutral-950 md:text-4xl">{article.title}</h2>
          <p className="mt-4 text-base leading-7 text-neutral-600">{article.excerpt}</p>
          <p className="mt-6 text-sm text-neutral-500">{formatDate(article.date)} · {minutes} min read</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-neutral-950">
            Read the article <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={href} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200">
        <CoverImage src={article.cover.src} alt={article.cover.alt} className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.04]" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="w-fit rounded-full border border-neutral-300 px-3 py-1 text-[11px] font-bold uppercase tracking-[.16em] text-neutral-700">{article.category}</span>
        <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-neutral-950">{article.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-neutral-600">{article.excerpt}</p>
        <p className="mt-5 text-xs text-neutral-500">{formatDate(article.date)} · {minutes} min read</p>
      </div>
    </Link>
  );
}