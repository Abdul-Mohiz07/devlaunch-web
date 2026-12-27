"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties } from "react";

import { Shot } from "@/components/product/Shot";
import { appScreenshots } from "@/config/screenshots";
import { cn } from "@/lib/utils";

type Tile = {
  id: string;
  name: string;
  /** Centre of the tile, as a percentage of the stage. */
  x: number;
  y: number;
  size: "l" | "m" | "s";
  /** back = tucked behind the screenshot, front = overlapping its edge. */
  depth: "back" | "mid" | "front";
  /** Seconds for one trip round the orbit, and for one bob. Negative = counter-clockwise. */
  orbit: number;
  bob: number;
  radius: number;
  /** Which screens keep this tile: all, tablet and up, or desktop only. */
  from: "base" | "md" | "lg";
};

/** Tools that learners meet across the 45 disciplines. Logos are the owners' own marks (devicon, MIT). */
const tiles: Tile[] = [
  { id: "python", name: "Python", x: 2, y: 17, size: "l", depth: "front", orbit: 22, bob: 6, radius: 8, from: "base" },
  { id: "react", name: "React", x: 74, y: 6, size: "m", depth: "front", orbit: 26, bob: 5.5, radius: 7, from: "base" },
  { id: "jupyter", name: "Jupyter", x: 97, y: 28, size: "m", depth: "mid", orbit: -24, bob: 6.5, radius: 9, from: "base" },
  { id: "github", name: "GitHub", x: 96, y: 70, size: "l", depth: "front", orbit: 28, bob: 5, radius: 8, from: "base" },
  { id: "postgresql", name: "PostgreSQL", x: 50, y: 97, size: "m", depth: "front", orbit: 32, bob: 6, radius: 6, from: "base" },
  { id: "docker", name: "Docker", x: 18, y: 94, size: "l", depth: "front", orbit: -25, bob: 5.8, radius: 8, from: "base" },
  { id: "vscode", name: "Visual Studio Code", x: 80, y: 94, size: "m", depth: "back", orbit: -20, bob: 7.5, radius: 7, from: "md" },
  { id: "pytorch", name: "PyTorch", x: 22, y: 6, size: "s", depth: "back", orbit: -30, bob: 7, radius: 6, from: "md" },
  { id: "tensorflow", name: "TensorFlow", x: 47, y: 2, size: "m", depth: "back", orbit: 34, bob: 6.2, radius: 6, from: "lg" },
  { id: "git", name: "Git", x: 1, y: 60, size: "s", depth: "mid", orbit: 21, bob: 7, radius: 6, from: "lg" },
];

const visibility = {
  base: "block",
  md: "hidden sm:block",
  lg: "hidden lg:block",
} as const;

const depthStyle = {
  back: "z-0 opacity-80",
  mid: "z-10",
  front: "z-20",
} as const;

/**
 * The real overview screenshot, ringed by tool logos that drift on slow orbits.
 * The logos are decoration: hidden from assistive technology, no motion for
 * people who ask for less, and every position is a percentage so the stage
 * never forces horizontal scrolling.
 */
export function HeroVisual() {
  const reduce = useReducedMotion();

  return (
    <div>
      <div className="relative mx-auto aspect-[1/0.8] w-full max-w-[680px] [--tile-l:52px] [--tile-m:44px] [--tile-s:36px] sm:[--tile-l:80px] sm:[--tile-m:66px] sm:[--tile-s:54px] lg:[--tile-l:88px] lg:[--tile-m:70px] lg:[--tile-s:58px]">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 80"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full text-slate-500/25"
        >
          <ellipse cx="50" cy="40" rx="47" ry="36" fill="none" stroke="currentColor" strokeWidth="0.25" strokeDasharray="0.8 1.6" vectorEffect="non-scaling-stroke" />
          <ellipse cx="50" cy="40" rx="40" ry="31" fill="none" stroke="currentColor" strokeWidth="0.25" vectorEffect="non-scaling-stroke" opacity="0.6" />
        </svg>

        <div className="absolute inset-x-[7%] top-1/2 z-10 -translate-y-1/2">
          <Shot name="overview" priority caption={false} sizes="(min-width: 1024px) 540px, 90vw" />
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {tiles.map((tile, index) => {
            const dir = tile.orbit < 0 ? "reverse" : "normal";
            const vars = {
              left: `${tile.x}%`,
              top: `${tile.y}%`,
              "--tile": `var(--tile-${tile.size})`,
              "--orbit-dur": `${Math.abs(tile.orbit)}s`,
              "--orbit-dir": dir,
              "--orbit-r": `${tile.radius}px`,
              "--bob-dur": `${tile.bob}s`,
              "--delay": `-${(index * 3.7) % 11}s`,
            } as CSSProperties;

            return (
              <motion.div
                key={tile.id}
                initial={reduce ? false : { opacity: 0, scale: 0.55 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 140, damping: 16, delay: reduce ? 0 : 0.5 + index * 0.08 }}
                style={vars}
                className={cn("absolute -translate-x-1/2 -translate-y-1/2", depthStyle[tile.depth], visibility[tile.from])}
              >
                <div className="tech-orbit">
                  <div className="tech-bob">
                    <div className="tech-tile group pointer-events-auto">
                      <Image src={`/tech/${tile.id}.svg`} alt="" width={64} height={64} unoptimized className="h-[56%] w-[56%] select-none" draggable={false} />
                      <span className="tech-label">{tile.name}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      <p className="mx-auto mt-9 max-w-[640px] text-xs text-faint">
        <span className="font-medium text-muted">{appScreenshots.overview.label}.</span> Real screenshot from the DevLaunch 1.1.0
        development build. Tool logos belong to their owners and show technologies used across the disciplines; they do not imply endorsement.
      </p>
    </div>
  );
}
