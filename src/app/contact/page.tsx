import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SectionLabel } from "@/components/SectionLabel";

export default function ContactPage() {
  return <><Navbar /><main className="contact-page section-shell"><SectionLabel>Contact</SectionLabel><h1>Let&apos;s make something <em>useful.</em></h1><p>Have a research question, a technical problem, or an idea worth exploring? I&apos;m always open to thoughtful conversations.</p><a className="email-link" href="mailto:kaiser.ahmed@example.com">kaiser.ahmed@example.com <ArrowUpRight size={24} /></a><div className="contact-grid"><div><span className="mono">Email</span><p>For project, research, and collaboration conversations.</p></div><div><span className="mono">Elsewhere</span><p>GitHub · LinkedIn · Google Scholar<br /><small>Replace these placeholders with verified profile links.</small></p></div></div><Link className="text-link" href="/">Return to the portfolio <span aria-hidden="true">→</span></Link></main><footer className="site-footer section-shell"><span>© 2026 Kaiser Ahmed</span><Link href="/">Back home ↑</Link></footer></>;
}
