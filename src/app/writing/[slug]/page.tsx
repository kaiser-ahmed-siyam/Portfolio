import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { SectionLabel } from "@/components/SectionLabel";
import { writingEntries } from "@/data/portfolio";

export function generateStaticParams() { return writingEntries.map(({ slug }) => ({ slug })); }

export default async function WritingDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = writingEntries.find((item) => item.slug === slug);
  if (!entry) notFound();
  return <><Navbar /><main className="article-page section-shell"><Link className="back-link" href="/writing">← Back to writing</Link><SectionLabel>{entry.type} · {entry.readTime}</SectionLabel><h1>{entry.title}</h1><p className="detail-lede">{entry.description}</p><div className="article-body"><SectionLabel>Opening note</SectionLabel><p>This article is a prepared content slot for the portfolio. Replace this paragraph with the finished piece when the argument, examples, and supporting references are ready.</p><SectionLabel>Keep it grounded</SectionLabel><p>The writing section is intentionally simple: one clear idea, a readable structure, and enough context for a reader to understand both the claim and its limits.</p></div></main><footer className="site-footer section-shell"><span>© 2026 Kaiser Ahmed</span><Link href="/writing">All writing ↑</Link></footer></>;
}
