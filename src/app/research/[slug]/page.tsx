import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { SectionLabel } from "@/components/SectionLabel";
import { researchEntries } from "@/data/portfolio";

export function generateStaticParams() { return researchEntries.map(({ slug }) => ({ slug })); }

export default async function ResearchDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = researchEntries.find((item) => item.slug === slug);
  if (!entry) notFound();
  return <><Navbar /><main className="article-page section-shell"><Link className="back-link" href="/research">← Back to research</Link><div className="tag-row">{entry.themes.map((theme) => <span key={theme}>{theme}</span>)}</div><SectionLabel>{entry.year} · {entry.type}</SectionLabel><h1>{entry.title}</h1><p className="detail-lede">{entry.description}</p><div className="article-hero"><span>Research note</span><strong>Evidence before certainty.</strong></div><div className="article-body"><SectionLabel>Abstract</SectionLabel><p>{entry.abstract}</p><SectionLabel>Research direction</SectionLabel><p>This page is structured as a living research record. Add the paper, dataset, figures, references, and verified results here as the work is finalized.</p></div></main><footer className="site-footer section-shell"><span>© 2026 Kaiser Ahmed</span><Link href="/research">All research ↑</Link></footer></>;
}
