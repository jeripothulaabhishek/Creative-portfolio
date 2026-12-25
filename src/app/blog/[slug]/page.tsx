import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/navigation/Navbar";
import ContactFooter from "@/components/portfolio/ContactFooter";
import BlogHeader from "@/components/blog/BlogHeader";
import BlogContent from "@/components/blog/BlogContent";
import RelatedArticles from "@/components/blog/RelatedArticles";
import RelatedProjects from "@/components/blog/RelatedProjects";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blogs";
import { getServiceBySlug } from "@/data/services";
import { PERSON_NAME, SITE_NAME, SITE_URL } from "@/lib/seo";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: post.seoTitle,
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: post.seoTitle,
      description: post.description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [PERSON_NAME],
      images: [
        {
          url: post.coverImage,
          alt: post.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.description,
      images: [post.coverImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const relatedServices = post.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        headline: post.title,
        description: post.description,
        url: postUrl,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        keywords: post.tags.join(", "),
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: PERSON_NAME,
        },
        publisher: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: PERSON_NAME,
        },
        image: {
          "@type": "ImageObject",
          url: `${SITE_URL}${post.coverImage}`,
          name: post.coverAlt,
        },
        mainEntityOfPage: postUrl,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#F7F7F3] text-[#111111]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <article>
        <BlogHeader post={post} />

        <div className="py-16 px-6 md:px-12 max-w-[1100px] mx-auto space-y-12">
          <BlogContent sections={post.sections} />

          {/* Related Services CTA */}
          {relatedServices.length > 0 && (
            <section className="bg-[#111111] text-white rounded-3xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="font-mono-meta text-xs font-bold text-[#FFB800] uppercase tracking-widest block mb-2">
                  NEED HELP WITH THIS FOR YOUR BRAND?
                </span>
                <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight">
                  EXPLORE RELEVANT SERVICES
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {relatedServices.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FFB800] text-[#111111] hover:bg-white font-display font-bold text-xs uppercase transition-colors"
                  >
                    <span>{srv.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          <RelatedProjects slugs={post.relatedProjectSlugs} />
          <RelatedArticles currentSlug={post.slug} />
        </div>
      </article>

      <ContactFooter />
    </main>
  );
}
