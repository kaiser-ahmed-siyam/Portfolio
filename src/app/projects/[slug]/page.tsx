import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { SectionLabel } from "@/components/SectionLabel";
import { projects } from "@/data/portfolio";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <><Navbar /><main className="detail-page section-shell"><Link className="back-link" href="/projects">← Back to projects</Link><div className="tag-row">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div><SectionLabel>{project.year} · {project.category}</SectionLabel><h1>{project.title}{project.accentTitle && <> <em>{project.accentTitle}</em></>}</h1><p className="detail-lede">{project.description}</p><div className="detail-actions"><a className="button button-primary" href="#overview">Read case study <ArrowUpRight size={17} /></a><span className="button button-secondary disabled">Links coming soon</span></div><ProjectArtwork index={project.index} large /><div className="detail-nav"><a href="#overview">Overview</a><a href="#architecture">System</a><a href="#methodology">Methodology</a><a href="#learnings">Learnings</a></div><div className="detail-content"><article id="overview"><SectionLabel>01 · Overview</SectionLabel><h2>{project.overview}</h2><p>{project.problem}</p></article><article id="architecture"><SectionLabel>02 · System architecture</SectionLabel><div className="architecture-grid">{project.architecture.map((step, index) => <div key={step}><span>0{index + 1}</span><strong>{step}</strong></div>)}</div></article><article id="methodology"><SectionLabel>03 · Methodology</SectionLabel><p className="detail-body">{project.methodology}</p></article><article id="learnings"><SectionLabel>04 · Key learnings</SectionLabel><ul className="learning-list">{project.learnings.map((learning) => <li key={learning}>{learning}</li>)}</ul></article></div></main><footer className="site-footer section-shell"><span>© 2026 Kaiser Ahmed</span><Link href="/projects">All projects ↑</Link></footer></>;
}
