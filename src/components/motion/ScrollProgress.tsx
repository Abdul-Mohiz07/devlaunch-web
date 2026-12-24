"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin gradient bar at the top of the viewport that tracks reading progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-brand via-sky to-violet"
      style={{ scaleX }}
    />
  );
}
