import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import Navbar from "@/components/navigation/Navbar";
import ContactFooter from "@/components/portfolio/ContactFooter";
import BlogCard from "@/components/blog/BlogCard";
import { BLOG_POSTS } from "@/data/blogs";
import { PERSON_NAME, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Design Insights & Case Study Blog",
  description:
    "Articles and practical guides by Abhishek Goud on brand identity, social media creative design, poster art direction, and Next.js websites for businesses in Hyderabad and India.",
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Design Insights & Case Study Blog | Abhishek Goud",
    description:
      "Practical guides on branding, social media creatives, poster design, and fast business websites.",
    url: `${SITE_URL}/blog`,
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function BlogIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        url: `${SITE_URL}/blog`,
        name: "Abhishek Goud — Design Insights & Case Studies",
        publisher: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: PERSON_NAME,
        },
        blogPost: BLOG_POSTS.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          url: `${SITE_URL}/blog/${post.slug}`,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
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

      <section className="pt-32 pb-20 px-6 md:px-12 max-w-[1400px] mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono-meta text-xs font-bold text-[#707070] hover:text-[#111111] transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO PORTFOLIO</span>
        </Link>

        <div className="mb-14 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E5E0] shadow-xs mb-4">
            <BookOpen className="w-3.5 h-3.5 text-[#FFB800]" />
            <span className="font-mono-meta text-xs font-bold text-[#111111] tracking-widest uppercase">
              DESIGN JOURNAL &amp; CASE STUDIES
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#111111] leading-none mb-5">
            DESIGN INSIGHTS.
          </h1>
          <p className="text-lg text-[#707070] leading-relaxed">
            Practical guides and behind-the-scenes breakdowns on brand identity, social media creatives, poster art direction, and fast Next.js websites for growing businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <ContactFooter />
    </main>
  );
}
