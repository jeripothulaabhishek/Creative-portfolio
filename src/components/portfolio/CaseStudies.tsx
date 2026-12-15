"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Sparkle3D from "@/components/ui/Sparkle3D";
import { PORTFOLIO_CATEGORIES } from "@/data/projects";

export default function CaseStudies() {
  const tedxCategory = PORTFOLIO_CATEGORIES.find(
    (cat) => cat.id === "tedx-ace-2026"
  );
  const mainProject = tedxCategory?.projects[0];

  if (!mainProject) return null;

  return (
    <section className="py-14 bg-[#F7F7F3] bg-swiss-grid border-b border-[#E5E5E0]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* COMPACT SECTION HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5E5E0] shadow-xs mb-3">
              <Sparkle3D className="w-3.5 h-3.5" />
              <span className="font-mono-meta text-[11px] font-semibold text-[#FFB800] tracking-widest uppercase">
                07 / FEATURED CASE STUDY
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111] uppercase tracking-tight">
              TEDx ACE COLLEGE — 2026.
            </h2>
          </div>

          <Link
            href={`/work/${mainProject.slug}`}
            className="inline-flex items-center gap-2 bg-[#111111] text-white hover:bg-[#FFB800] hover:text-[#111111] px-5 py-3 rounded-xl font-display font-bold text-xs transition-all duration-300 self-start sm:self-auto"
          >
            <span>FULL CASE STUDY</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* COMPACT HORIZONTAL CASE STUDY CARD */}
        <div className="bg-white border border-[#E5E5E0] rounded-3xl overflow-hidden shadow-card grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT: IMAGE */}
          <div className="lg:col-span-6 relative h-[240px] sm:h-[300px] lg:h-auto lg:min-h-[300px] bg-[#111111] overflow-hidden">
            <Image
              src="/tedx-ace-2026/tedx-1.png"
              alt="TEDx ACE College 2026 Event Branding"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-4 left-4 bg-[#111111]/80 backdrop-blur-md px-3 py-1.5 rounded-full font-mono-meta text-[10px] font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FFB800]" />
              FLAGSHIP 2026
            </div>
          </div>

          {/* RIGHT: CONCISE SUMMARY & METADATA */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[#707070] text-sm sm:text-base leading-relaxed mb-5">
                Complete visual identity system, speaker launch posters, 4K LED stage graphics, attendee credential badges, and social campaign engineered for TEDx ACE Engineering College 2026.
              </p>

              <div className="flex flex-wrap gap-2">
                {["Brand Identity", "Speaker Posters", "4K Stage Loops", "Delegate Badges", "Social Suite"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[#F7F7F3] border border-[#E5E5E0] font-mono-meta text-[11px] font-semibold text-[#111111]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[#E5E5E0]">
              <div>
                <span className="font-mono-meta text-[10px] text-[#707070] uppercase block">CLIENT</span>
                <span className="font-display text-xs font-bold text-[#111111]">TEDx ACE College</span>
              </div>
              <div>
                <span className="font-mono-meta text-[10px] text-[#707070] uppercase block">ROLE</span>
                <span className="font-display text-xs font-bold text-[#111111]">Design Lead</span>
              </div>
              <div>
                <span className="font-mono-meta text-[10px] text-[#707070] uppercase block">YEAR</span>
                <span className="font-display text-xs font-bold text-[#111111]">2026</span>
              </div>
              <div>
                <span className="font-mono-meta text-[10px] text-[#707070] uppercase block">SCOPE</span>
                <span className="font-display text-xs font-bold text-[#FFB800]">Identity & Stage</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
