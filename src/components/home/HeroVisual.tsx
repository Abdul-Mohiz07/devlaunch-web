import Image from "next/image";
import type { CSSProperties } from "react";

import { Shot } from "@/components/product/Shot";
import { appScreenshots } from "@/config/screenshots";
import { techLogos } from "@/data/techLogos";
import { cn } from "@/lib/utils";

/**
 * Vertical squash applied to the whole orbit layer. Circles become ellipses;
 * each logo undoes it (scaleY(1 / FLATTEN)) so the marks stay undistorted.
 */
const FLATTEN = 0.74;

type Ring = {
  key: string;
  /** Radius as a percentage of the stage width. */
  radius: number;
  /** Seconds per revolution. */
  duration: number;
  direction: "normal" | "reverse";
  /** Logo size in px at small / large screens. */
  size: [number, number];
  /** Further rings are quieter, which reads as depth. */
  opacity: number;
  /** Angle of the first logo, so rings do not line up. */
  offset: number;
  show: string;
  logos: string[];
};

const rings: Ring[] = [
  {
    key: "inner",
    radius: 40.5,
    duration: 80,
    direction: "normal",
    size: [26, 30],
    opacity: 1,
    offset: 8,
    show: "hidden sm:block",
    logos: ["python", "javascript", "react", "docker", "git", "linux", "cplusplus", "java", "nodejs", "postgresql", "github", "typescript"],
  },
  {
    key: "middle",
    radius: 46,
    duration: 110,
    direction: "reverse",
    size: [22, 25],
    opacity: 0.88,
    offset: 20,
    show: "hidden sm:block",
    logos: [
      "tensorflow", "pytorch", "jupyter", "pandas", "numpy", "scikitlearn", "kubernetes", "aws",
      "azure", "googlecloud", "mongodb", "mysql", "vscode", "nextjs", "go", "rust",
    ],
  },
  {
    key: "outer",
    radius: 50.5,
    duration: 150,
    direction: "normal",
    size: [18, 21],
    opacity: 0.72,
    offset: 2,
    show: "hidden lg:block",
    logos: [
      "matlab", "arduino", "raspberrypi", "autocad", "blender", "unity", "flutter", "kalilinux", "wireshark",
      "cisco", "terraform", "jenkins", "ansys", "labview", "kicad", "huggingface", "opencv", "angular",
    ],
  },
  {
    key: "mobile",
    radius: 48,
    duration: 120,
    direction: "normal",
    size: [22, 22],
    opacity: 0.9,
    offset: 10,
    show: "block sm:hidden",
    logos: ["python", "javascript", "react", "docker", "github", "tensorflow", "postgresql", "linux", "arduino", "matlab"],
  },
];

const nameOf = new Map(techLogos.map((logo) => [logo.id, logo.name]));

/**
 * The real overview screenshot in front, with tool logos orbiting behind it on
 * three concentric elliptical paths. Rings rotate about the hero's centre; each
 * logo counter-rotates so it stays upright. Pure CSS transforms, decorative,
 * hidden from assistive technology, static under prefers-reduced-motion.
 */
export function HeroVisual() {
  return (
    <div>
      <div className="orbit-stage relative mx-auto aspect-[1/0.82] w-full max-w-[640px] lg:max-w-[700px]">
        <div aria-hidden="true" className="orbit-enter pointer-events-none absolute inset-0 z-0">
          <div className="absolute inset-0" style={{ transform: `scaleY(${FLATTEN})` }}>
            {rings.map((ring) => (
              <div key={ring.key} className={ring.show}>
                {/* the visible path */}
                <div
                  className="absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-400/[0.13]"
                  style={{ width: `${ring.radius * 2}%` }}
                />
                {/* the rotating carrier */}
                <div
                  className="orbit-ring absolute left-1/2 top-1/2 aspect-square"
                  style={
                    {
                      width: `${ring.radius * 2}%`,
                      marginLeft: `-${ring.radius}%`,
                      marginTop: `-${ring.radius}%`,
                      "--dur": `${ring.duration}s`,
                      "--dir": ring.direction,
                    } as CSSProperties
                  }
                >
                  {ring.logos.map((id, index) => {
                    const angle = ((ring.offset + (360 / ring.logos.length) * index) * Math.PI) / 180;
                    return (
                      <div
                        key={id}
                        className="absolute h-0 w-0"
                        style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
                      >
                        <div
                          className="orbit-counter"
                          style={
                            {
                              "--dur": `${ring.duration}s`,
                              "--dir": ring.direction,
                              "--inv": 1 / FLATTEN,
                              "--s-sm": `${ring.size[0]}px`,
                              "--s-lg": `${ring.size[1]}px`,
                              opacity: ring.opacity,
                            } as CSSProperties
                          }
                        >
                          <Image
                            src={`/tech/${id}.svg`}
                            alt=""
                            title={nameOf.get(id)}
                            width={32}
                            height={32}
                            unoptimized
                            draggable={false}
                            className={cn("orbit-logo select-none", index % 4 === 1 && "orbit-pulse")}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* flex centring, not a translate, so the screenshot lands on whole pixels and stays sharp */}
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="w-[84%] sm:w-[74%]">
            <Shot name="overview" priority caption={false} sizes="(min-width: 1024px) 520px, 84vw" className="hero-shot" />
          </div>
        </div>
      </div>
      <p className="mx-auto mt-3 max-w-[640px] text-xs leading-relaxed text-faint">
        <span className="font-medium text-muted">{appScreenshots.overview.label}.</span> Real screenshot from the DevLaunch 1.1.0
        development build. Tool logos belong to their owners and show technologies used across the disciplines; they do not imply endorsement.
      </p>
    </div>
  );
}
