import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";

export default function RelatedArticles({ currentSlug }: { currentSlug: string }) {
  const related = BLOG_POSTS.filter((p) => p.slug !== currentSlug).slice(0, 3);
  if (related.length === 0) return null;

  return (
    <section className="pt-12 border-t border-[#E5E5E0]">
      <span className="font-mono-meta text-xs font-bold text-[#707070] uppercase tracking-widest block mb-5">
        RELATED ARTICLES
      </span>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {related.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group bg-white border border-[#E5E5E0] hover:border-[#111111] rounded-2xl p-5 shadow-xs transition-all flex flex-col justify-between gap-3"
          >
            <div>
              <span className="font-mono-meta text-[10px] font-bold text-[#FFB800] uppercase block mb-1.5">
                {post.category}
              </span>
              <h3 className="font-display text-base font-bold text-[#111111] group-hover:text-[#FFB800] transition-colors line-clamp-2">
                {post.title}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1 font-mono-meta text-[11px] font-bold text-[#111111]">
              <span>READ</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
