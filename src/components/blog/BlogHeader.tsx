import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import type { BlogPost } from "@/data/blogs";
import { PERSON_NAME } from "@/lib/seo";

export default function BlogHeader({ post }: { post: BlogPost }) {
  return (
    <header className="pt-32 pb-12 px-6 md:px-12 max-w-[1100px] mx-auto border-b border-[#E5E5E0]">
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 font-mono-meta text-xs text-[#707070]">
        <Link href="/" className="hover:text-[#111111] transition-colors">
          HOME
        </Link>
        <span>/</span>
        <Link href="/blog" className="hover:text-[#111111] transition-colors">
          BLOG
        </Link>
        <span>/</span>
        <span className="text-[#111111] font-bold truncate">{post.category}</span>
      </nav>

      <Link
        href="/blog"
        className="inline-flex items-center gap-2 font-mono-meta text-xs font-bold text-[#707070] hover:text-[#111111] transition-colors mb-6 group"
      >
        <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
        <span>ALL ARTICLES</span>
      </Link>

      <div className="mb-6">
        <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#E5E5E0] font-mono-meta text-xs font-bold text-[#FFB800] uppercase tracking-widest mb-4">
          {post.category}
        </span>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#111111] tracking-tight leading-tight mb-5">
          {post.title}
        </h1>

        <p className="text-lg text-[#707070] leading-relaxed max-w-3xl">
          {post.description}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-6 font-mono-meta text-xs text-[#707070] mb-10">
        <span className="inline-flex items-center gap-1.5 text-[#111111] font-bold">
          <User className="w-3.5 h-3.5 text-[#FFB800]" />
          {PERSON_NAME} • Hyderabad, India
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          Published: {post.publishedAt} (Updated: {post.updatedAt})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          {post.readTime}
        </span>
      </div>

      <div className="relative h-[280px] sm:h-[420px] w-full rounded-3xl overflow-hidden bg-[#111111] border border-[#E5E5E0] shadow-card">
        <Image
          src={post.coverImage}
          alt={post.coverAlt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1050px"
          className="object-cover"
        />
      </div>
    </header>
  );
}
