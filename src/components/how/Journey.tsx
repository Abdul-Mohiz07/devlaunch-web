"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Check } from "lucide-react";

import { FeatureVisual } from "@/components/features/FeatureVisual";
import { appScreenshots } from "@/config/screenshots";
import { Reveal } from "@/components/motion/Reveal";
import { journeyStages } from "@/data/journey";
import { cn } from "@/lib/utils";

const visualKinds = {
  discover: "explorer",
  install: "install",
  learn: "roadmap",
  build: "projects",
} as const;

const accents = {
  discover: "brand",
  install: "sky",
  learn: "violet",
  build: "brand",
} as const;

/** Real screenshots of the desktop app for stages that have one. */
const stageScreenshots: Partial<Record<(typeof journeyStages)[number]["key"], { src: string; alt: string }>> = {
  install: appScreenshots.toolkits,
  learn: appScreenshots.roadmaps,
};

/** Scroll-through journey with a sticky stage index on desktop. */
export function Journey() {
  const [active, setActive] = useState<(typeof journeyStages)[number]["key"]>("discover");

  useEffect(() => {
    const sections = journeyStages
      .map((stage) => document.getElementById(stage.key))
      .filter((element): element is HTMLElement => element !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id as (typeof journeyStages)[number]["key"]);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-[250px_1fr] lg:gap-14">
      {/* Sticky stage index (desktop) */}
      <aside className="hidden lg:block">
        <div className="sticky top-28">
          <p className="eyebrow">The journey</p>
          <ol className="relative mt-5 space-y-1.5 border-l border-line pl-4">
            {journeyStages.map((stage) => {
              const isActive = active === stage.key;
              return (
                <li key={stage.key} className="relative">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-[21px] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full transition-all duration-300",
                      isActive ? "scale-150 bg-brand-soft shadow-[0_0_12px_2px_rgba(99,102,241,0.6)]" : "bg-slate-700",
                    )}
                  />
                  <a
                    href={`#${stage.key}`}
                    onClick={() => setActive(stage.key)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "flex items-baseline gap-2.5 rounded-lg px-3 py-2.5 text-sm transition-colors duration-300",
                      isActive
                        ? "bg-brand/10 font-medium text-white"
                        : "text-muted hover:bg-white/[0.03] hover:text-slate-200",
                    )}
                  >
                    <span className="font-mono text-[10px] text-faint">{stage.number}</span>
                    <span className="uppercase tracking-[0.14em]">{stage.label}</span>
                  </a>
                </li>
              );
            })}
          </ol>
          <p className="mt-6 text-xs leading-relaxed text-faint">
            Scroll to move through the four stages of the DevLaunch workflow.
          </p>
        </div>
      </aside>

      {/* Stages */}
      <div>
        {journeyStages.map((stage, index) => {
          const screenshot = stageScreenshots[stage.key];
          return (
          <section
            key={stage.key}
            id={stage.key}
            aria-labelledby={`${stage.key}-title`}
            className={cn(
              "scroll-mt-28 border-b border-line/60 pb-16",
              index === 0 ? "pt-0" : "pt-16",
              index === journeyStages.length - 1 && "border-b-0 pb-0",
            )}
          >
            <Reveal y={18}>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-brand-soft">{stage.number}</span>
                <span className="h-px w-8 bg-gradient-to-r from-brand/70 to-transparent" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
                  {stage.label}
                </span>
              </div>
              <h2
                id={`${stage.key}-title`}
                className="mt-4 text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl"
              >
                {stage.title}
              </h2>
              <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-muted">{stage.summary}</p>
              <ul className="mt-5 grid gap-2.5">
                {stage.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-soft" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.12} y={22} className="mt-8">
              <div className="ring-gradient panel overflow-hidden p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-2">
                  <span aria-hidden="true" className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400/60" />
                    <span className="h-2 w-2 rounded-full bg-amber-300/60" />
                    <span className="h-2 w-2 rounded-full bg-mint/60" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                    {stage.caption}
                  </span>
                </div>
                {screenshot ? (
                  <Image
                    src={screenshot.src}
                    alt={screenshot.alt}
                    width={1320}
                    height={860}
                    sizes="(min-width: 1024px) 760px, 100vw"
                    className="h-auto w-full rounded-lg border border-line"
                  />
                ) : (
                  <FeatureVisual kind={visualKinds[stage.key]} accent={accents[stage.key]} />
                )}
              </div>
            </Reveal>
          </section>
          );
        })}
      </div>
    </div>
  );
}
