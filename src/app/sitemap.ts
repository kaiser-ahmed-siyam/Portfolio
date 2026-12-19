import type { MetadataRoute } from "next";
import { projects, researchEntries, writingEntries } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kaiser-ahmed.dev";
  const staticPaths = ["", "/projects", "/research", "/writing", "/contact"];
  const projectPaths = projects.map(({ slug }) => `/projects/${slug}`);
  const researchPaths = researchEntries.map(({ slug }) => `/research/${slug}`);
  const writingPaths = writingEntries.map(({ slug }) => `/writing/${slug}`);
  return [...staticPaths, ...projectPaths, ...researchPaths, ...writingPaths].map((path) => ({ url: `${baseUrl}${path}`, lastModified: new Date() }));
}
