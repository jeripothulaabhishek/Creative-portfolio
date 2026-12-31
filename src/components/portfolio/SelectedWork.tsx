"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, FolderOpen, Images, X } from "lucide-react";
import Sparkle3D from "@/components/ui/Sparkle3D";
import { ImageGallery } from "@/components/ui/image-gallery";
import { PORTFOLIO_CATEGORIES } from "@/data/projects";
import {
  SELECTED_FOLDERS,
  TEDX_FOLDER,
  type SelectedFolderProject,
} from "@/data/selectedFolders";

function ParallaxImageFrame({
  src,
  alt,
  className = "",
  priority = false,
  contain = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  contain?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {contain && (
        <Image
          src={src}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover blur-2xl opacity-35 scale-110 pointer-events-none"
        />
      )}
      <motion.div
        style={mounted && !reduceMotion ? { y } : undefined}
        className={contain ? "absolute inset-3" : "absolute -inset-5"}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={`${
            contain ? "object-contain drop-shadow-xl" : "object-cover"
          } group-hover:scale-105 transition-transform duration-700 ease-out`}
          priority={priority}
        />
      </motion.div>
    </div>
  );
}

export default function SelectedWork() {
  const [activeFolder, setActiveFolder] =
    useState<SelectedFolderProject | null>(null);

  const tedxCategory = PORTFOLIO_CATEGORIES.find(
    (cat) => cat.id === "tedx-ace-2026"
  );
  const flagshipProject = tedxCategory?.projects[0];

  const projectFolders = SELECTED_FOLDERS.filter(
    (f) => f.id !== "swapna-catering"
  );
  const swapnaFolder = SELECTED_FOLDERS.find(
    (f) => f.id === "swapna-catering"
  );

  // Lock body scroll & close folder modal on Escape (only when lightbox isn't open)
  useEffect(() => {
    if (!activeFolder) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveFolder(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeFolder]);

  return (
    <section id="work" className="py-24 bg-[#F7F7F3] border-b border-[#E5E5E0]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E5E5E0] shadow-xs mb-4">
              <span className="font-mono-meta text-xs font-semibold text-[#FFB800] tracking-widest uppercase">
                03 / SELECTED WORK
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#111111] uppercase tracking-tight">
              SELECTED WORK.
            </h2>
          </div>
          <p className="text-[#707070] text-base max-w-md">
            Click any project folder to explore the full curated gallery—spanning brand identities, agency campaigns, jewellery luxury, and social carousels.
          </p>
        </div>

        {/* TIER 1: FLAGSHIP HERO PROJECT — TEDx ACE 2026 (ALL 7 CREATIVES IN ONE PLACE) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {flagshipProject && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              onClick={() => setActiveFolder(TEDX_FOLDER)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveFolder(TEDX_FOLDER);
                }
              }}
              className="lg:col-span-12 group relative bg-white border border-[#E5E5E0] hover:border-[#111111] rounded-2xl overflow-hidden shadow-card hover:shadow-lift transition-all duration-300 cursor-pointer"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                <ParallaxImageFrame
                  src={flagshipProject.image}
                  alt={flagshipProject.title}
                  priority
                  className="lg:col-span-7 h-[320px] sm:h-[400px] lg:h-[440px] bg-[#111111]"
                />

                <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between font-mono-meta text-xs text-[#707070] mb-4">
                      <span className="inline-flex items-center gap-1.5 uppercase tracking-widest text-[#FFB800] font-bold">
                        <Sparkle3D className="w-3.5 h-3.5" />
                        FLAGSHIP • {TEDX_FOLDER.items.length} CREATIVES
                      </span>
                      <span>{flagshipProject.year}</span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111] uppercase tracking-tight mb-3 group-hover:text-[#FFB800] transition-colors">
                      {TEDX_FOLDER.title}
                    </h3>

                    <p className="text-[#707070] text-sm sm:text-base leading-relaxed mb-5">
                      {TEDX_FOLDER.tagline}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {flagshipProject.deliverables.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 rounded-full bg-[#F7F7F3] border border-[#E5E5E0] text-xs font-mono-meta text-[#111111]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#E5E5E0] flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono-meta text-xs font-bold text-[#111111] uppercase">
                      <Images className="w-4 h-4 text-[#FFB800]" />
                      VIEW ALL {TEDX_FOLDER.items.length} TEDx CREATIVES
                    </span>
                    <Link
                      href={`/work/${flagshipProject.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#111111] text-white hover:bg-[#FFB800] hover:text-[#111111] font-mono-meta text-[11px] font-bold uppercase transition-colors"
                    >
                      <span>CASE STUDY</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TIER 2: ALL 6 PROJECT FOLDERS IN ONE UNIFIED 3x2 PORTRAIT GRID */}
          <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectFolders.map((folder, idx) => (
              <motion.button
                key={folder.id}
                type="button"
                onClick={() => setActiveFolder(folder)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.06 * idx }}
                className="text-left group bg-white border border-[#E5E5E0] rounded-2xl overflow-hidden shadow-card hover:shadow-lift hover:-translate-y-1 hover:border-[#111111] transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative w-full aspect-[3/4] bg-[#111111] overflow-hidden">
                  <ParallaxImageFrame
                    src={folder.coverImage}
                    alt={folder.title}
                    contain
                    className="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 via-transparent to-[#111111]/20 pointer-events-none" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
                    <span
                      className={`px-2.5 py-1 rounded-full font-mono-meta text-[10px] font-bold uppercase tracking-wider shadow-sm truncate ${folder.badgeStyle}`}
                    >
                      {folder.category}
                    </span>
                    <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#111111]/85 backdrop-blur-md text-white font-mono-meta text-[10px] font-bold">
                      <Images className="w-3 h-3 text-[#FFB800]" />
                      {folder.items.length}
                    </span>
                  </div>
                </div>

                <div className="p-6 w-full flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between font-mono-meta text-[11px] text-[#707070] mb-1">
                      <span className="uppercase tracking-wider font-bold text-[#111111] truncate">
                        {folder.client}
                      </span>
                      <span>{folder.year}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#111111] uppercase tracking-tight group-hover:text-[#FFB800] transition-colors">
                      {folder.title}
                    </h3>
                    <p className="text-[#707070] text-sm mt-1.5 leading-relaxed line-clamp-2">
                      {folder.tagline}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[#E5E5E0] flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono-meta text-[11px] font-bold text-[#111111] uppercase">
                      <FolderOpen className="w-3.5 h-3.5 text-[#FFB800]" />
                      OPEN GALLERY
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#F7F7F3] border border-[#E5E5E0] text-[#111111] flex items-center justify-center group-hover:bg-[#111111] group-hover:text-[#FFB800] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* TIER 3: SWAPNA CATERING MENU BOOK (COMPACT HORIZONTAL CARD) */}
          {swapnaFolder && (
            <motion.button
              type="button"
              onClick={() => setActiveFolder(swapnaFolder)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-12 text-left group bg-white border border-[#E5E5E0] hover:border-[#111111] rounded-2xl overflow-hidden shadow-card hover:shadow-lift transition-all duration-300 grid grid-cols-1 md:grid-cols-12 items-center"
            >
              <div className="md:col-span-4 relative h-56 md:h-64 bg-[#FAF9F5] overflow-hidden">
                <ParallaxImageFrame
                  src={swapnaFolder.coverImage}
                  alt={swapnaFolder.title}
                  contain
                  className="w-full h-full"
                />
              </div>
              <div className="md:col-span-8 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#111111] text-[#FFB800] font-mono-meta text-[10px] font-bold uppercase tracking-wider mb-3">
                    {swapnaFolder.category} • {swapnaFolder.items.length} PAGES
                  </span>
                  <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111] uppercase tracking-tight group-hover:text-[#FF6B35] transition-colors">
                    {swapnaFolder.title}
                  </h4>
                  <p className="text-[#707070] text-sm sm:text-base mt-1.5 max-w-xl">
                    {swapnaFolder.tagline}
                  </p>
                </div>
                <span className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F7F7F3] border border-[#E5E5E0] group-hover:bg-[#111111] group-hover:text-[#FFB800] font-mono-meta text-xs font-bold uppercase transition-colors self-start sm:self-center">
                  <FolderOpen className="w-4 h-4" />
                  <span>VIEW MENU PAGES</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </motion.button>
          )}
        </div>
      </div>

      {/* FOLDER GALLERY MODAL (POWERED BY ImageGallery) */}
      <AnimatePresence>
        {activeFolder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveFolder(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#111111]/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[88vh] flex flex-col bg-[#F7F7F3] border border-[#E5E5E0] rounded-3xl shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 p-5 sm:p-7 bg-white border-b border-[#E5E5E0]">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span
                      className={`px-3 py-0.5 rounded-full font-mono-meta text-[10px] font-bold uppercase tracking-wider ${activeFolder.badgeStyle}`}
                    >
                      {activeFolder.category}
                    </span>
                    <span className="font-mono-meta text-[11px] text-[#707070] uppercase">
                      {activeFolder.client} • {activeFolder.items.length} DESIGNS
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111] uppercase tracking-tight">
                    {activeFolder.title}
                  </h3>
                  <p className="text-sm text-[#707070] mt-1">
                    {activeFolder.tagline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveFolder(null)}
                  aria-label="Close folder preview"
                  className="shrink-0 p-2.5 rounded-full bg-[#F7F7F3] border border-[#E5E5E0] text-[#111111] hover:bg-[#111111] hover:text-[#FFB800] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Masonry ImageGallery */}
              <div className="p-5 sm:p-7 overflow-y-auto flex-1">
                <ImageGallery
                  items={activeFolder.items}
                  layout="masonry"
                  columns={3}
                  minColumnWidth={190}
                  label={`${activeFolder.title} gallery`}
                />
              </div>

              {/* Modal Footer CTA */}
              <div className="px-5 sm:px-7 py-4 bg-white border-t border-[#E5E5E0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="font-mono-meta text-xs text-[#707070]">
                  Click any design to open full-screen lightbox • Use arrow keys or swipe to navigate
                </span>
                <Link
                  href="#contact"
                  onClick={() => setActiveFolder(null)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFB800] hover:bg-[#111111] text-[#111111] hover:text-[#FFB800] font-display font-bold text-xs uppercase transition-colors self-start sm:self-auto"
                >
                  <span>START A SIMILAR PROJECT</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
