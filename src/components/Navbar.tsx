"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  ["About", "/#about"],
  ["Work", "/#work"],
  ["Research", "/#research"],
  ["Skills", "/#skills"],
  ["Education", "/#education"],
  ["Contact", "/#contact"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main [id]"));
    const sectionObserver = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      }),
      { rootMargin: "-35% 0px -55%" },
    );

    sections.forEach((section) => sectionObserver.observe(section));

    const updateScrollState = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0);
      setScrolled(window.scrollY > 24);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => {
      sectionObserver.disconnect();
      window.removeEventListener("scroll", updateScrollState);
    };
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-shell">
        <Link className="brand" href="/" aria-label="Kaiser Ahmed home">
          KA<span>.</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([label, href]) => <a className={activeSection === href.replace("/#", "") ? "is-active" : ""} key={href} href={href}>{label}</a>)}
          <ThemeToggle />
        </nav>
        <button className="mobile-menu-button" type="button" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={19} /> : <Menu size={19} />}
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>
      <div className="scroll-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {links.map(([label, href]) => <a className={activeSection === href.replace("/#", "") ? "is-active" : ""} key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <ThemeToggle />
        </nav>
      )}
    </header>
  );
}
