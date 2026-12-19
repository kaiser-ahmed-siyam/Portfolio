import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SectionLabel } from "@/components/SectionLabel";
import { researchEntries } from "@/data/portfolio";

export default function ResearchPage() {
  return <><Navbar /><main className="listing-page section-shell"><SectionLabel>Research / publications</SectionLabel><h1>Questions worth<br /><em>examining.</em></h1><p className="listing-intro">Research notes and academic work exploring how statistical thinking can make intelligent systems more reliable, interpretable, and useful.</p><div className="article-list">{researchEntries.map((entry) => <Link className="article-card" href={`/research/${entry.slug}`} key={entry.slug}><span className="pdf-mark">PDF</span><span className="article-copy"><strong>{entry.title}</strong><span>{entry.year} · {entry.type}</span><small>{entry.description}</small></span><ArrowUpRight size={22} /></Link>)}</div></main><footer className="site-footer section-shell"><span>© 2026 Kaiser Ahmed</span><Link href="/">Back home ↑</Link></footer></>;
}
