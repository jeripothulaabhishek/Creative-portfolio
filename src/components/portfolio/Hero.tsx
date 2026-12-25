"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Sparkle3D from "@/components/ui/Sparkle3D";

import KineticRibbon from "./KineticRibbon";

const HeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
});

const MARQUEE_ITEMS = [
  "BRAND IDENTITY",
  "POSTER ART",
  "UI & WEB DESIGN",
  "MARKETING & EVENT GRAPHICS",
  "TYPOGRAPHY & EDITORIAL",
  "UI/UX DESIGN",
  "TEDx BRANDING",
];

function CountUpMetric({
  target,
  suffix = "",
  duration = 1.4,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion) {
      setValue(target);
      return;
    }
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, target, duration, reduceMotion]);

  return (
    <span ref={ref} className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111] tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-28 pb-12 md:pt-36 md:pb-16 overflow-hidden bg-[#F7F7F3] bg-swiss-grid border-b border-[#E5E5E0]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* LEFT COLUMN: EDITORIAL CONTENT */}
          <div className="lg:col-span-6 flex flex-col items-start justify-center z-10">

            {/* EYEBROW BADGES */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-2 mb-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E5E0] shadow-xs">
                <Sparkle3D className="w-4 h-4" />
                <span className="font-mono-meta text-xs font-bold text-[#111111] tracking-wider uppercase">
                  01 / DESIGNER • DEVELOPER • EXPERIENCE MAKER
                </span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111111] text-white text-[11px] font-mono-meta tracking-wider uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>OPEN FOR COMMISSIONS</span>
              </div>
            </motion.div>

            {/* HERO DISPLAY HEADLINE */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[82px] font-extrabold text-[#111111] leading-[0.95] tracking-tight uppercase mb-8"
            >
              I TURN
              <br />
              IDEAS INTO
              <br />
              <span className="relative inline-block text-[#111111]">
                EXPERIENCES.
                <span className="absolute bottom-2 left-0 w-full h-3.5 bg-[#FFB800] -z-10 rounded-sm" />
              </span>
            </motion.h1>

            {/* SUPPORTING POSITIONING STATEMENT */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-[#707070] font-normal leading-relaxed max-w-xl mb-10"
            >
              <span className="font-bold text-[#111111]">Graphic &amp; visual designer in Hyderabad, India × creative frontend developer.</span> Crafting brand identities, social media creatives, advertising campaigns, and responsive digital experiences for brands worldwide.
            </motion.p>

            {/* ACTION BUTTONS & 3-PATH ORIENTATION NAV */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col gap-6 w-full mb-12"
            >
              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
                <Link
                  href="#work"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#FFB800] text-[#111111] hover:bg-[#111111] hover:text-[#FFB800] font-display font-bold text-sm px-8 py-4 rounded-xl shadow-md transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <span>EXPLORE WORK</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <Link
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#111111] text-white hover:bg-[#FFB800] hover:text-[#111111] font-display font-bold text-sm px-8 py-4 rounded-xl shadow-md transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <span>LET'S BUILD</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* 3-PATH ORIENTATION CARD SELECTOR (AWARD UX ORIENTATION) */}
              <div className="pt-6 border-t border-[#E5E5E0] grid grid-cols-3 gap-3 max-w-xl">
                <Link
                  href="#work"
                  className="group bg-white hover:bg-[#111111] border border-[#E5E5E0] p-3.5 rounded-2xl transition-all duration-300 flex flex-col justify-between"
                >
                  <span className="font-mono-meta text-[10px] font-bold text-[#FFB800] tracking-widest block">01 / PATH</span>
                  <span className="font-display font-extrabold text-xs sm:text-sm text-[#111111] group-hover:text-white uppercase transition-colors">SELECTED WORK</span>
                </Link>

                <Link
                  href="#archive"
                  className="group bg-white hover:bg-[#111111] border border-[#E5E5E0] p-3.5 rounded-2xl transition-all duration-300 flex flex-col justify-between"
                >
                  <span className="font-mono-meta text-[10px] font-bold text-[#19C8D8] tracking-widest block">02 / PATH</span>
                  <span className="font-display font-extrabold text-xs sm:text-sm text-[#111111] group-hover:text-white uppercase transition-colors">EXPERIMENTS</span>
                </Link>

                <Link
                  href="#about"
                  className="group bg-white hover:bg-[#111111] border border-[#E5E5E0] p-3.5 rounded-2xl transition-all duration-300 flex flex-col justify-between"
                >
                  <span className="font-mono-meta text-[10px] font-bold text-[#FF6B35] tracking-widest block">03 / PATH</span>
                  <span className="font-display font-extrabold text-xs sm:text-sm text-[#111111] group-hover:text-white uppercase transition-colors">WHO I AM</span>
                </Link>
              </div>
            </motion.div>

            {/* CREDIBILITY METRICS STRIP */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-6 border-t border-[#E5E5E0] w-full space-y-5"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                <div>
                  <CountUpMetric target={10} suffix="+" />
                  <span className="block font-mono-meta text-[11px] text-[#707070] uppercase tracking-wider font-medium mt-0.5">Brands & Businesses</span>
                </div>
                <div>
                  <CountUpMetric target={2} suffix="+ Yrs" />
                  <span className="block font-mono-meta text-[11px] text-[#707070] uppercase tracking-wider font-medium mt-0.5">Freelance Experience</span>
                </div>
                <div>
                  <CountUpMetric target={3} suffix=" Mos" />
                  <span className="block font-mono-meta text-[11px] text-[#707070] uppercase tracking-wider font-medium mt-0.5">Agency Internship</span>
                </div>
                <div>
                  <CountUpMetric target={20} suffix="+" />
                  <span className="block font-mono-meta text-[11px] text-[#707070] uppercase tracking-wider font-medium mt-0.5">Projects Delivered</span>
                </div>
              </div>

              {/* INTERNSHIP EXPERIENCE HIGHLIGHT */}
              <div className="bg-white border border-[#E5E5E0] rounded-2xl p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded-md bg-[#FFB800] text-[#111111] font-mono-meta text-[10px] font-bold uppercase tracking-wider">
                      3 MONTHS INTERNSHIP
                    </span>
                    <span className="font-mono-meta text-[10px] text-[#707070] uppercase tracking-wider">
                      September 2026 – December 2027 | Hyderabad
                    </span>
                  </div>
                  <p className="font-display text-sm font-bold text-[#111111]">
                    Creative Design Intern — Brilliant Brains AI Digital Marketing Pvt. Ltd.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>

          {/* RIGHT COLUMN: 3D HERO CREATIVE STUDIO SCENE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 relative flex items-center justify-center w-full"
          >
            <HeroScene3D />
          </motion.div>

        </div>
      </div>

      {/* SUBTLE SCROLL TO EXPLORE INDICATOR */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="hidden md:flex absolute bottom-16 right-12 flex-col items-center gap-2 z-20 pointer-events-none"
      >
        <span className="font-mono-meta text-[10px] font-bold text-[#707070] tracking-widest uppercase rotate-90 origin-right translate-x-4">
          SCROLL
        </span>
        <div className="w-5 h-9 rounded-full border-2 border-[#111111]/30 p-1 flex justify-center mt-6">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-[#FFB800]"
          />
        </div>
      </motion.div>

      {/* 3D VELOCITY KINETIC SCROLL RIBBON */}
      <KineticRibbon />
    </section>
  );
}
