import type { BlogSection } from "@/data/blogs";

export default function BlogContent({ sections }: { sections: BlogSection[] }) {
  return (
    <div className="space-y-10">
      {sections.map((section) => (
        <section
          key={section.heading}
          className="bg-white border border-[#E5E5E0] rounded-3xl p-6 sm:p-8 shadow-xs"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight mb-4">
            {section.heading}
          </h2>
          <div className="space-y-4">
            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base text-[#525252] leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          {section.bullets && section.bullets.length > 0 && (
            <ul className="mt-5 space-y-3 border-t border-[#E5E5E0] pt-5">
              {section.bullets.map((b, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#111111] leading-relaxed"
                >
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#FFB800] shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
