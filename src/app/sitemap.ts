import { MetadataRoute } from "next";
import { PORTFOLIO_CATEGORIES } from "@/data/projects";
import { SITE_URL } from "@/lib/seo";

const INDEXABLE_CATEGORY_IDS = new Set([
  "tedx-ace-2026",
  "filimy-posters",
  "web-showcase",
]);

const EXTRA_INDEXABLE_SLUGS = new Set([
  "tedx-ace-college",
  "swapna-catering-menu",
  "vidhara-social-campaign",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-25T00:00:00.000Z");
  const seenSlugs = new Set<string>();
  const projectUrls: MetadataRoute.Sitemap = [];

  for (const category of PORTFOLIO_CATEGORIES) {
    const isIndexableCategory = INDEXABLE_CATEGORY_IDS.has(category.id);

    for (const project of category.projects) {
      if (!project.slug || seenSlugs.has(project.slug)) continue;
      if (!isIndexableCategory && !EXTRA_INDEXABLE_SLUGS.has(project.slug)) {
        continue;
      }

      seenSlugs.add(project.slug);
      projectUrls.push({
        url: `${SITE_URL}/work/${project.slug}`,
        lastModified,
        changeFrequency: "monthly",
        priority: project.featured ? 0.9 : 0.8,
      });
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
