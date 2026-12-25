import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import type { BlogPost } from "@/data/blogs";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group bg-white border border-[#E5E5E0] hover:border-[#111111] rounded-3xl overflow-hidden shadow-card hover:shadow-lift transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="relative h-56 w-full bg-[#111111] overflow-hidden">
          <Image
            src={post.coverImage}
            alt={post.coverAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-full bg-[#111111]/85 backdrop-blur-md text-[#FFB800] font-mono-meta text-[10px] font-bold uppercase tracking-wider">
              {post.category}
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between font-mono-meta text-[11px] text-[#707070] mb-2">
            <span>{post.publishedAt}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {post.readTime}
            </span>
          </div>

          <h2 className="font-display text-xl font-extrabold text-[#111111] leading-snug group-hover:text-[#FFB800] transition-colors mb-2.5">
            {post.title}
          </h2>

          <p className="text-sm text-[#707070] leading-relaxed line-clamp-3">
            {post.description}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-4 border-t border-[#E5E5E0] flex items-center justify-between">
        <span className="font-mono-meta text-xs font-bold text-[#111111] uppercase">
          READ ARTICLE
        </span>
        <span className="w-8 h-8 rounded-full bg-[#F7F7F3] border border-[#E5E5E0] flex items-center justify-center text-[#111111] group-hover:bg-[#111111] group-hover:text-[#FFB800] transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}
