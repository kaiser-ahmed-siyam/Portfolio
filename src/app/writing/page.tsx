import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SectionLabel } from "@/components/SectionLabel";
import { writingEntries } from "@/data/portfolio";

export default function WritingPage() {
  return <><Navbar /><main className="listing-page section-shell"><SectionLabel>Writing / notes</SectionLabel><h1>Thinking in<br /><em>public.</em></h1><p className="listing-intro">Short essays and working notes on machine learning, research engineering, and the choices behind reliable systems.</p><div className="article-list">{writingEntries.map((entry) => <Link className="writing-card" href={`/writing/${entry.slug}`} key={entry.slug}><span className="mono">{entry.type}</span><strong>{entry.title}</strong><p>{entry.description}</p><span className="text-link">{entry.readTime} <ArrowUpRight size={16} /></span></Link>)}</div></main><footer className="site-footer section-shell"><span>© 2026 Kaiser Ahmed</span><Link href="/">Back home ↑</Link></footer></>;
}
