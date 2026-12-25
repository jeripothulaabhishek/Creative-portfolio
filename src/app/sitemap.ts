import { MetadataRoute } from "next";
import { PORTFOLIO_CATEGORIES } from "@/data/projects";
import { BLOG_POSTS } from "@/data/blogs";
import { SERVICES_DATA } from "@/data/services";
import { SITE_URL } from "@/lib/seo";

const INDEXABLE_CATEGORY_IDS = new Set([
  "tedx-ace-2026",
  "filimy-posters",
  "web-showcase",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-25T00:00:00.000Z");
  const seenSlugs = new Set<string>();
  const projectUrls: MetadataRoute.Sitemap = [];

  for (const category of PORTFOLIO_CATEGORIES) {
    if (!INDEXABLE_CATEGORY_IDS.has(category.id)) continue;

    for (const project of category.projects) {
      if (!project.slug || seenSlugs.has(project.slug)) continue;
      seenSlugs.add(project.slug);
      projectUrls.push({
        url: `${SITE_URL}/work/${project.slug}`,
        lastModified,
        changeFrequency: "monthly",
        priority: project.featured ? 0.9 : 0.8,
      });
    }
  }

  const serviceUrls: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/services`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...SERVICES_DATA.map((service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];

  const blogUrls: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...BLOG_POSTS.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(`${post.updatedAt}T00:00:00.000Z`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...serviceUrls,
    ...blogUrls,
    ...projectUrls,
  ];
}
