"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PerspectiveTunnelHero from "@/components/ui/perspective-tunnel-hero";

export default function IntroGate() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const handleReplay = () => setShowIntro(true);
    window.addEventListener("replay-portfolio-intro", handleReplay);
    return () => window.removeEventListener("replay-portfolio-intro", handleReplay);
  }, []);

  useEffect(() => {
    if (!showIntro) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showIntro]);

  const handleComplete = () => {
    setShowIntro(false);
  };

  return (
    <AnimatePresence mode="wait">
      {showIntro && (
        <motion.div
          key="portfolio-intro-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03, filter: "blur(6px)" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[70] will-change-transform"
        >
          <PerspectiveTunnelHero onComplete={handleComplete} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
