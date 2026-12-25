import { MetadataRoute } from "next";
import { PORTFOLIO_CATEGORIES } from "@/data/projects";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-25T00:00:00.000Z");
  const seenSlugs = new Set<string>();
  const projectUrls: MetadataRoute.Sitemap = [];

  for (const category of PORTFOLIO_CATEGORIES) {
    for (const project of category.projects) {
      if (project.slug && !seenSlugs.has(project.slug)) {
        seenSlugs.add(project.slug);
        projectUrls.push({
          url: `${SITE_URL}/work/${project.slug}`,
          lastModified,
          changeFrequency: "monthly",
          priority: project.featured ? 0.9 : 0.8,
        });
      }
    }
  }

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...projectUrls,
  ];
}
