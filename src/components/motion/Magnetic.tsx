"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** Maximum movement in pixels. Keep it small so the hit area stays stable. */
  strength?: number;
};

/**
 * Gently pulls its child toward the pointer on fine-pointer devices.
 * Does nothing for keyboard users, touch screens and reduced motion.
 */
export function Magnetic({ children, className, strength = 8 }: MagneticProps) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const handleMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (reduce || event.pointerType !== "mouse") return;
    const target = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - target.left) / target.width - 0.5;
    const relY = (event.clientY - target.top) / target.height - 0.5;
    x.set(relX * strength * 2);
    y.set(relY * strength * 2);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      className={className}
      style={{ x: springX, y: springY, display: "inline-flex" }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onBlur={reset}
    >
      {children}
    </motion.span>
  );
}
