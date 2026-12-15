"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Palette, Layers, Film, Code, Compass, Sparkles } from "lucide-react";
import Link from "next/link";

const SERVICES = [
  {
    num: "01",
    title: "BRAND IDENTITY",
    subtitle: "VISUAL ARCHITECTURE & LOGO SYSTEMS",
    desc: "Crafting iconic vector logo marks, complete visual design systems, brand guidelines, typography hierarchies, and print/digital identity suites.",
    deliverables: ["Logo Design", "Visual Identity Systems", "Brand Guidelines", "Typography Rules", "Color Systems"],
    accent: "from-[#FFB800]/20 via-transparent to-transparent",
    badgeColor: "bg-[#FFB800]/10 border-[#FFB800]/30 text-[#111111]",
    icon: Palette,
    href: "#work",
  },
  {
    num: "02",
    title: "DIGITAL EXPERIENCES",
    subtitle: "WEBSITES, LANDING PAGES & UI/UX",
    desc: "Designing and engineering responsive websites, landing pages, modern user interfaces, and interactive web applications that engage visitors.",
    deliverables: ["UI/UX Interface Design", "Responsive Websites", "Next.js Web Apps", "Wireframing & Prototyping", "Design Systems"],
    accent: "from-[#00D2FF]/20 via-transparent to-transparent",
    badgeColor: "bg-[#00D2FF]/10 border-[#00D2FF]/30 text-[#00D2FF]",
    icon: Code,
    href: "#web-showcase",
  },
  {
    num: "03",
    title: "SOCIAL & CONTENT",
    subtitle: "CAMPAIGNS, AD CAROUSELS & THUMBNAILS",
    desc: "Building high-converting social media creatives, ad campaigns, Instagram carousels, marketing banners, and YouTube thumbnail graphics.",
    deliverables: ["Social Media Campaigns", "Ad Carousels", "YouTube Thumbnails", "Marketing Banners", "Event Collateral"],
    accent: "from-[#FF6B35]/20 via-transparent to-transparent",
    badgeColor: "bg-[#FF6B35]/10 border-[#FF6B35]/30 text-[#FF6B35]",
    icon: Layers,
    href: "#work",
  },
  {
    num: "04",
    title: "MOTION & VISUALS",
    subtitle: "REELS, MOTION GRAPHICS & ANIMATIONS",
    desc: "Creating short-form promo video reels, kinetic typography, logo reveals, stage background animations, and dynamic visual storytelling.",
    deliverables: ["Instagram & TikTok Reels", "Motion Graphics", "Logo Ident Animations", "Stage Backdrops", "Video Graphics"],
    accent: "from-[#8E2DE2]/20 via-transparent to-transparent",
    badgeColor: "bg-[#8E2DE2]/10 border-[#8E2DE2]/30 text-[#8E2DE2]",
    icon: Film,
    href: "#archive",
  },
];

export default function WhatICreate() {
  return (
    <section id="services" className="relative py-14 bg-[#F7F7F3] bg-swiss-grid border-b border-[#E5E5E0] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">

        {/* COMPACT SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5E5E0] shadow-xs mb-3"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FFB800]" />
              <span className="font-mono-meta text-[11px] font-semibold text-[#111111] tracking-widest uppercase">
                03 / WHAT I CREATE
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111] uppercase tracking-tight"
            >
              WHAT I CREATE.
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sm sm:text-base text-[#707070] font-normal leading-relaxed max-w-md self-start md:self-auto"
          >
            Core creative disciplines tailored to elevate brands, build digital products, and capture attention.
          </motion.p>
        </div>

        {/* 4 COMPACT EDITORIAL CAPABILITY CARDS IN ONE ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="bg-white border border-[#E5E5E0] rounded-2xl p-5 sm:p-6 shadow-card hover:shadow-lift hover:border-[#FFB800]/60 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                <div>
                  <div className="flex justify-between items-center mb-4 z-10 relative">
                    <span className="font-display text-3xl font-black text-[#111111]/15 group-hover:text-[#FFB800] transition-colors">
                      {service.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#F7F7F3] border border-[#E5E5E0] flex items-center justify-center text-[#111111] group-hover:bg-[#111111] group-hover:text-[#FFB800] transition-all duration-300">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#111111] uppercase tracking-tight mb-2">
                    {service.title}
                  </h3>

                  <p className="text-[#707070] text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
                    {service.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-0.5 rounded-full bg-[#F7F7F3] border border-[#E5E5E0] font-mono-meta text-[10px] font-semibold text-[#111111]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3.5 border-t border-[#E5E5E0] flex justify-between items-center z-10 relative">
                  <span className="font-mono-meta text-[11px] font-bold text-[#111111] uppercase tracking-wider">
                    EXPLORE
                  </span>
                  <Link
                    href={service.href}
                    className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center group-hover:bg-[#FFB800] group-hover:text-[#111111] transition-all duration-300"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
