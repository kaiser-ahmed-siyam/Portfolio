import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionLabel } from "@/components/SectionLabel";
import { education, projects, research, skills } from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="top">
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <SectionLabel>Statistics graduate · AI/ML engineer & researcher</SectionLabel>
            <h1 id="hero-title">Exploring intelligence.<br />Engineering <em>possibilities.</em></h1>
            <p className="hero-description">Building intelligent systems through machine learning, deep learning, computer vision, and empirical research.</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowDown size={17} /></a><a className="button button-secondary" href="#contact">Get in touch <ArrowUpRight size={17} /></a></div>
            <p className="social-line">GitHub · LinkedIn · Email · Scholar</p>
          </div>
          <div className="portrait-placeholder" aria-label="Portrait placeholder"><span>Portrait / replace with profile image</span><div className="portrait-mark">KA.</div></div>
        </section>

        <section id="about" className="about section-shell section-rule">
          <div className="about-copy"><SectionLabel>About me</SectionLabel><h2>A statistician&apos;s perspective on <em>intelligent</em> systems.</h2><p>I combine statistical thinking with modern machine learning to investigate real-world problems. My work spans computer vision, time-series forecasting, natural language processing, and AI research.</p><a className="text-link" href="#contact">Let&apos;s connect <span aria-hidden="true">→</span></a></div>
          <div className="stat-grid"><div className="stat-card"><strong>3+</strong><span>Years of learning</span></div><div className="stat-card"><strong>03</strong><span>Featured projects</span></div><div className="stat-card"><strong>01</strong><span>Research thesis</span></div><div className="stat-card"><strong>∞</strong><span>Curiosity</span></div></div>
        </section>

        <section id="work" className="work section-band section-shell"><div className="section-heading"><div><SectionLabel>Featured projects</SectionLabel><h2>Selected work</h2></div><Link className="text-link" href="/projects">View all projects <span aria-hidden="true">→</span></Link></div><div className="project-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></section>

        <section id="research" className="research section-shell section-rule"><SectionLabel>Research & publications</SectionLabel><h2>Latest research</h2><Link href="/projects/lstm-vs-arima" className="research-card"><span className="pdf-mark">PDF</span><span className="research-copy"><strong>{research.title}</strong><span>{research.year} · {research.type}</span><small>{research.description}</small></span><span className="button button-secondary">Read project <ArrowUpRight size={16} /></span></Link></section>

        <section id="skills" className="skills section-band section-shell"><SectionLabel>Expertise</SectionLabel><h2>Core competencies</h2><div className="skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></section>

        <section id="education" className="education section-shell section-rule"><SectionLabel>Education</SectionLabel><h2>Academic journey</h2><div className="education-card"><div><span className="mono">{education.period}</span><h3>{education.degree}</h3><p>{education.institution}</p></div><ul>{education.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div></section>

        <section id="contact" className="contact section-band section-shell"><SectionLabel>Have a question or an idea?</SectionLabel><h2>Let&apos;s build something <em>thoughtful.</em></h2><a className="email-link" href="mailto:kaiserahmed2001@gmail.com">kaiserahmed2001@gmail.com <ArrowUpRight size={24} /></a><div className="contact-actions"><CopyEmailButton /><a className="button button-secondary" href="https://github.com/kaiser-ahmed-siyam">GitHub <ArrowUpRight size={15} /></a><a className="button button-secondary" href="https://www.linkedin.com/in/kaiser-ahmed-siyam">LinkedIn <ArrowUpRight size={15} /></a></div></section>
      </main>
      <footer className="site-footer section-shell"><span>© 2026 Kaiser Ahmed</span><span>Designed & built with intent</span><a href="#top">Back to top ↑</a></footer>
    </>
  );
}
