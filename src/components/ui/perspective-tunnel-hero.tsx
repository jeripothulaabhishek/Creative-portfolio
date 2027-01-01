"use client";

import {
  motion,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
  MotionValue,
} from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export interface TunnelImageItem {
  src: string;
  title: string;
  tag: string;
  accent: string;
  highlighted?: boolean;
}

const MANDATORY_HIGHLIGHTS: TunnelImageItem[] = [
  {
    src: "/projects/Brillirant brains/bollybreeze-2027.jpg",
    title: "BollyBreeze 2027",
    tag: "EVENT POSTER",
    accent: "bg-[#FFB800] text-[#111111]",
  },
  {
    src: "/projects/FIshers Vault/1.jpg",
    title: "Fishers Vault",
    tag: "SOCIAL AD",
    accent: "bg-[#19C8D8] text-[#111111]",
  },
  {
    src: "/projects/Brillirant brains/pravasi-new-year-2027.jpg",
    title: "Pravasi 2027",
    tag: "CAMPAIGN",
    accent: "bg-[#FF6B35] text-white",
  },
  {
    src: "/projects/vidhara/new-year-2027.jpg",
    title: "Vidhara 2027",
    tag: "CAMPAIGN",
    accent: "bg-[#19C8D8] text-[#111111]",
  },
  {
    src: "/projects/pavansaigoldsheetjewellers/7.jpg",
    title: "Pavan Sai Gold",
    tag: "LUXURY",
    accent: "bg-[#FFB800] text-[#111111]",
  },
];

const IMAGE_POOL: TunnelImageItem[] = [
  // TEDx ACE 2026
  { src: "/tedx-ace-2026/tedx-1.png", title: "TEDx ACE 2026", tag: "EVENT BRAND", accent: "bg-[#FFB800] text-[#111111]" },
  { src: "/tedx-ace-2026/tedx-2.png", title: "Speaker Series", tag: "TYPOGRAPHY", accent: "bg-[#FF6B35] text-white" },
  { src: "/tedx-ace-2026/tedx-5.png", title: "TEDx Promo Suite", tag: "SOCIAL", accent: "bg-[#19C8D8] text-[#111111]" },

  // Movie Posters (filimy-designs)
  { src: "/filimy-designs/kalki1.jpg", title: "Kalki 2898 AD", tag: "MOVIE POSTER", accent: "bg-[#FFB800] text-[#111111]" },
  { src: "/filimy-designs/f1-poster.png", title: "F1 Cinema Art", tag: "MOVIE POSTER", accent: "bg-[#FF6B35] text-white" },
  { src: "/filimy-designs/AAVESHAM C.jpg", title: "Aavesham Art", tag: "MOVIE POSTER", accent: "bg-[#19C8D8] text-[#111111]" },
  { src: "/filimy-designs/Retro poster.jpg", title: "Retro Cinema", tag: "MOVIE POSTER", accent: "bg-[#FFB800] text-[#111111]" },
  { src: "/filimy-designs/1-nenokkadine.jpg", title: "1 Nenokkadine", tag: "MOVIE POSTER", accent: "bg-[#19C8D8] text-[#111111]" },

  // Social Media & Brand Campaigns (public/projects)
  { src: "/projects/FIshers Vault/2.jpg", title: "Fishers Campaign", tag: "SOCIAL AD", accent: "bg-[#FFB800] text-[#111111]" },
  { src: "/projects/FIshers Vault/6.jpg", title: "Fishers Story", tag: "BRANDING", accent: "bg-[#FF6B35] text-white" },
  { src: "/projects/pavansaigoldsheetjewellers/5.jpg", title: "Heritage Gold", tag: "JEWELLERY", accent: "bg-[#FF6B35] text-white" },
  { src: "/projects/pavansaigoldsheetjewellers/8.jpg", title: "Bridal Edit", tag: "SOCIAL", accent: "bg-[#19C8D8] text-[#111111]" },
  { src: "/projects/Brillirant brains/medical1.jpg", title: "Healthcare Ad", tag: "AGENCY", accent: "bg-[#19C8D8] text-[#111111]" },
  { src: "/projects/Brillirant brains/sw1 (1).jpg", title: "Brilliant Social", tag: "AGENCY", accent: "bg-[#FF6B35] text-white" },
  { src: "/projects/Brillirant brains/sw1 (2).jpg", title: "Growth Creative", tag: "SOCIAL AD", accent: "bg-[#FFB800] text-[#111111]" },
  { src: "/projects/vidhara/creative-01-thumb.webp", title: "Vidhara Launch", tag: "CAMPAIGN", accent: "bg-[#19C8D8] text-[#111111]" },
  { src: "/projects/vidhara/creative-02-thumb.webp", title: "Vidhara Story", tag: "BRANDING", accent: "bg-[#FFB800] text-[#111111]" },
  { src: "/projects/vidhara/creative-03-thumb.webp", title: "Vidhara Motif", tag: "CULTURAL", accent: "bg-[#FF6B35] text-white" },
  { src: "/projects/Tejas elite/1.jpg", title: "Tejas Elite", tag: "BRANDING", accent: "bg-[#FFB800] text-[#111111]" },
  { src: "/projects/Carousels/1/23.jpg", title: "Social Carousel", tag: "CAROUSEL", accent: "bg-[#19C8D8] text-[#111111]" },
];

const INITIAL_IMAGES = [...MANDATORY_HIGHLIGHTS, ...IMAGE_POOL.slice(0, 4)];

function buildShuffledIntroImages(): TunnelImageItem[] {
  const copy = [...IMAGE_POOL];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  const picked = copy.slice(0, 4);
  // Always keep all 5 mandatory highlights in prominent slots
  return [
    MANDATORY_HIGHLIGHTS[0],
    picked[0],
    MANDATORY_HIGHLIGHTS[1],
    picked[1],
    MANDATORY_HIGHLIGHTS[2],
    picked[2],
    MANDATORY_HIGHLIGHTS[3],
    picked[3],
    MANDATORY_HIGHLIGHTS[4],
  ];
}

interface TunnelCardData {
  item: TunnelImageItem;
  angleCos: number;
  angleSin: number;
  radiusFactorX: number;
  radiusFactorY: number;
  rotationZ: number;
  index: number;
}

function buildTunnelCards(images: TunnelImageItem[]): TunnelCardData[] {
  return images.map((item, i) => {
    const goldenAngle = i * 137.5 * (Math.PI / 180);
    const radiusFactorX = 0.28 + (i % 3) * 0.08;
    const radiusFactorY = 0.26 + (i % 2) * 0.09;

    return {
      item,
      angleCos: Math.cos(goldenAngle),
      angleSin: Math.sin(goldenAngle),
      radiusFactorX,
      radiusFactorY,
      rotationZ: (i % 2 === 0 ? 1 : -1) * (3 + (i % 5) * 2),
      index: i,
    };
  });
}

const SPRING_CONFIG = { stiffness: 45, damping: 22, mass: 0.7 };

interface StageDimensions {
  width: number;
  height: number;
  isMobile: boolean;
}

function useCameraParallax(enabled: boolean) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, rawX, rawY]);

  return { x, y };
}

interface TunnelCardProps {
  card: TunnelCardData;
  progress: MotionValue<number>;
  pointer: { x: MotionValue<number>; y: MotionValue<number> };
  total: number;
  stage: StageDimensions;
}

function TunnelCard({
  card,
  progress,
  pointer,
  total,
  stage,
}: TunnelCardProps) {
  const staggerSpan = 0.55;
  const start = (card.index / total) * (1 - staggerSpan);
  const end = start + staggerSpan;

  const localProgress = useTransform(progress, [start, end], [0, 1]);

  const farZ = stage.isMobile ? -1200 : -1700;
  const nearZ = stage.isMobile ? 350 : 500;
  const z = useTransform(localProgress, [0, 1], [farZ, nearZ]);

  const opacity = useTransform(
    localProgress,
    [0, 0.18, 0.82, 0.98],
    [0, 1, 1, 0]
  );

  const cardWidth = stage.isMobile
    ? Math.max(130, Math.min(180, stage.width * 0.38))
    : Math.max(180, Math.min(260, stage.width * 0.17));

  const baseX = card.angleCos * (stage.width * card.radiusFactorX);
  const baseY = card.angleSin * (stage.height * card.radiusFactorY);
  const panStrength = stage.isMobile ? 20 : 45;

  const transform = useTransform(
    [z, pointer.x, pointer.y],
    ([currZ, px, py]: number[]) => {
      const offsetX = baseX - px * panStrength;
      const offsetY = baseY - py * panStrength;
      return `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), ${currZ}px) rotateZ(${card.rotationZ}deg)`;
    }
  );

  return (
    <motion.div
      style={{
        width: cardWidth,
        transform,
        opacity,
        zIndex: card.index + 1,
        backfaceVisibility: "hidden",
      }}
      className="pointer-events-auto absolute left-1/2 top-1/2 aspect-[4/5] will-change-transform select-none cursor-pointer"
    >
      {/* Crisp subtly-rounded editorial portfolio card */}
      <div className="group relative h-full w-full overflow-hidden rounded-xl bg-white border border-[#111111]/20 shadow-[0_20px_50px_rgba(17,17,17,0.18)] ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1">
        <Image
          src={card.item.src}
          alt={card.item.title}
          fill
          sizes="(max-width: 768px) 180px, 260px"
          quality={75}
          priority={card.index < 4}
          draggable={false}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Top-left rounded tag */}
        <div
          className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full border border-[#111111]/15 shadow-sm font-mono-meta text-[10px] font-bold tracking-wider uppercase ${card.item.accent}`}
        >
          {card.item.tag}
        </div>

        {/* Bottom title bar */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/50 to-transparent p-4 flex items-end justify-between">
          <span className="font-display text-xs sm:text-sm font-bold tracking-tight uppercase text-white drop-shadow-sm">
            {card.item.title}
          </span>
          <span className="font-mono-meta text-[10px] text-[#FFB800] font-bold">
            #{String(card.index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export interface PerspectiveTunnelHeroProps {
  images?: TunnelImageItem[];
  onComplete?: () => void;
}

export default function PerspectiveTunnelHero({
  images,
  onComplete,
}: PerspectiveTunnelHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);
  const reduce = useReducedMotion();

  // Shuffle fresh social media, branding, TEDx & movie poster images on every load
  const [activeImages, setActiveImages] = useState<TunnelImageItem[]>(
    images ?? INITIAL_IMAGES
  );

  useEffect(() => {
    if (!images) {
      setActiveImages(buildShuffledIntroImages());
    }
  }, [images]);

  const tunnelCards = useMemo(
    () => buildTunnelCards(activeImages),
    [activeImages]
  );

  const [stage, setStage] = useState<StageDimensions>({
    width: 1440,
    height: 900,
    isMobile: false,
  });

  useEffect(() => {
    const updateDimensions = () => {
      setStage({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth < 768,
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 48,
    damping: 24,
    mass: 0.8,
    restDelta: 0.0001,
  });

  // Trigger onComplete once the user scrolls through the tunnel or presses Escape
  useEffect(() => {
    if (!onComplete) return;
    const unsubscribe = smoothProgress.on("change", (latest) => {
      if (latest >= 0.97 && !completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    });
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !completedRef.current) {
        completedRef.current = true;
        onComplete();
      } else if (e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        const next = Math.min(1, rawProgress.get() + 0.18);
        rawProgress.set(next);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prev = Math.max(0, rawProgress.get() - 0.18);
        rawProgress.set(prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      unsubscribe();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [smoothProgress, onComplete]);

  // Handle wheel & touch swipe locally inside the 100svh viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const advance = (delta: number) => {
      const current = rawProgress.get();
      const next = Math.min(1, Math.max(0, current + delta));
      rawProgress.set(next);
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      advance(e.deltaY * 0.00075);
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null) return;
      e.preventDefault();
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      const diff = touchStartYRef.current - currentY;
      touchStartYRef.current = currentY;
      advance(diff * 0.0025);
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    el.addEventListener("touchstart", handleTouchStart, { passive: true });
    el.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      el.removeEventListener("wheel", handleWheel);
      el.removeEventListener("touchstart", handleTouchStart);
      el.removeEventListener("touchmove", handleTouchMove);
    };
  }, [rawProgress]);

  const pointer = useCameraParallax(!reduce);

  const titleScale = useTransform(smoothProgress, [0, 0.5, 1], [0.78, 1, 1.3]);
  const titleOpacity = useTransform(
    smoothProgress,
    [0, 0.12, 0.82, 1],
    [0.35, 1, 1, 0]
  );
  const promptOpacity = useTransform(smoothProgress, [0, 0.15], [1, 0]);
  const progressWidth = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <div
      ref={containerRef}
      className="relative h-[100svh] w-screen overflow-hidden bg-[#F7F7F3] text-[#111111] select-none flex items-center justify-center"
      style={{
        perspective: stage.isMobile ? "900px" : "1200px",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Subtle Editorial Dot Grid + Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#111111_1.2px,transparent_1.2px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_55%,transparent_100%)] opacity-[0.12]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,184,0,0.18)_0%,rgba(25,200,216,0.08)_40%,transparent_72%)]" />

      {/* Depth Ring Guides */}
      <div className="pointer-events-none absolute h-[48vmin] w-[48vmin] rounded-full border border-[#111111]/15" />
      <div className="pointer-events-none absolute h-[76vmin] w-[76vmin] rounded-full border border-dashed border-[#111111]/20" />

      {/* Top Bar: Clean Brand Pill (no star) + Rounded Skip Intro Button */}
      <div className="absolute top-5 left-5 right-5 sm:top-8 sm:left-10 sm:right-10 z-30 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-[#111111]/20 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#FFB800]" />
          <span className="font-mono-meta text-[11px] font-bold tracking-widest uppercase text-[#111111]">
            ABHISHEK // STUDIO
          </span>
        </div>

        {onComplete && (
          <button
            type="button"
            onClick={() => {
              completedRef.current = true;
              onComplete();
            }}
            className="pointer-events-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFB800] hover:bg-[#111111] text-[#111111] hover:text-[#FFB800] border border-[#111111]/20 shadow-md font-mono-meta text-xs font-bold uppercase tracking-wider transition-all"
          >
            <span>SKIP INTRO</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Central Anchor Typography */}
      <motion.div
        style={{ scale: titleScale, opacity: titleOpacity }}
        className="pointer-events-none z-0 flex flex-col items-center text-center px-6 max-w-xl"
      >
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#FFB800] border border-[#111111]/15 shadow-sm font-mono-meta text-[11px] font-bold uppercase tracking-[0.25em] text-[#111111] mb-5">
          ISSUE 01 // DESIGN ARCHIVE
        </div>
        <h2 className="font-display text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight leading-[0.9] uppercase text-[#111111]">
          INTO THE
          <br />
          <span className="relative inline-block">
            STUDIO.
            <span className="absolute bottom-1 sm:bottom-2 left-0 w-full h-3 sm:h-4 bg-[#FFB800] -z-10 rounded-full" />
          </span>
        </h2>
        <p className="mt-5 max-w-[38ch] text-sm sm:text-base font-medium text-[#707070]">
          Scroll or swipe to fly through Abhishek&apos;s visual archive and enter the portfolio.
        </p>
      </motion.div>

      {/* Bottom Scroll Prompt & Rounded Progress Bar */}
      <div className="pointer-events-none absolute bottom-6 sm:bottom-8 z-20 flex flex-col items-center gap-3 w-full px-6">
        <motion.div
          style={{ opacity: promptOpacity }}
          className="flex flex-col items-center gap-1.5 text-[11px] font-mono-meta font-bold uppercase tracking-[0.25em] text-[#111111]"
        >
          <span>SCROLL TO ENTER</span>
          <div className="h-5 w-0.5 bg-[#111111]/40 rounded-full" />
        </motion.div>

        <div className="w-48 sm:w-64 h-2 rounded-full bg-white/90 border border-[#111111]/15 overflow-hidden shadow-sm">
          <motion.div
            style={{ width: progressWidth }}
            className="h-full rounded-full bg-gradient-to-r from-[#FFB800] via-[#FF6B35] to-[#19C8D8]"
          />
        </div>
      </div>

      {/* 3D Z-Space Plane */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transformStyle: "preserve-3d" }}
      >
        {tunnelCards.map((card, i) => (
          <TunnelCard
            key={`${card.item.src}-${i}`}
            card={card}
            progress={smoothProgress}
            pointer={pointer}
            total={tunnelCards.length}
            stage={stage}
          />
        ))}
      </div>
    </div>
  );
}
