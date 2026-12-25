import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_CATEGORIES, type ProjectItem } from "@/data/projects";

export default function RelatedProjects({ slugs }: { slugs: string[] }) {
  const allProjects: ProjectItem[] = PORTFOLIO_CATEGORIES.flatMap((c) => c.projects);
  const matched = slugs
    .map((slug) => allProjects.find((p) => p.slug === slug))
    .filter((p): p is ProjectItem => Boolean(p));

  if (matched.length === 0) return null;

  return (
    <section className="pt-12 border-t border-[#E5E5E0]">
      <span className="font-mono-meta text-xs font-bold text-[#707070] uppercase tracking-widest block mb-5">
        RELATED PORTFOLIO CASE STUDIES
      </span>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {matched.map((project) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className="group bg-white border border-[#E5E5E0] hover:border-[#111111] rounded-2xl p-5 shadow-xs transition-all flex flex-col justify-between gap-3"
          >
            <div>
              <span className="font-mono-meta text-[10px] font-bold text-[#19C8D8] uppercase block mb-1.5">
                {project.category}
              </span>
              <h3 className="font-display text-base font-bold text-[#111111] group-hover:text-[#FFB800] transition-colors">
                {project.title}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1 font-mono-meta text-[11px] font-bold text-[#111111]">
              <span>VIEW PROJECT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
