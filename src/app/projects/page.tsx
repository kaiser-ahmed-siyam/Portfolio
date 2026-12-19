import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionLabel } from "@/components/SectionLabel";
import { projects } from "@/data/portfolio";

export default function ProjectsPage() {
  return <><Navbar /><main className="listing-page section-shell"><SectionLabel>Portfolio / projects</SectionLabel><h1>Work that turns questions<br />into <em>systems.</em></h1><p className="listing-intro">A growing collection of experiments, research, and engineering work. Each project is documented with the problem, process, and what I learned along the way.</p><div className="project-grid project-grid-list">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></main><footer className="site-footer section-shell"><span>© 2026 Kaiser Ahmed</span><Link href="/">Back home ↑</Link></footer></>;
}
