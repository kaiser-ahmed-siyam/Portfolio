import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProjectArtwork } from "@/components/ProjectArtwork";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card reveal-on-scroll">
      <Link href={`/projects/${project.slug}`} className="project-card-link">
        <ProjectArtwork index={project.index} />
        <div className="project-card-content">
          <div className="project-meta"><span>{project.year}</span><span>{project.category}</span></div>
          <h3>{project.title}{project.accentTitle && <><br /><em>{project.accentTitle}</em></>} <ArrowUpRight size={22} strokeWidth={1.4} /></h3>
          <p>{project.description}</p>
          <div className="project-tags" aria-label="Technologies">
            {project.technologies.slice(0, 3).map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <span className="text-link">View project <span aria-hidden="true">→</span></span>
        </div>
      </Link>
    </article>
  );
}
