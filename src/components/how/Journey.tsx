"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";

import { Shot } from "@/components/product/Shot";
import { Reveal } from "@/components/motion/Reveal";
import { journeyStages, type JourneyKey } from "@/data/journey";
import { cn } from "@/lib/utils";

/** Scroll-through journey with a sticky stage index on desktop. Every image is a real screenshot. */
export function Journey() {
  const [active, setActive] = useState<JourneyKey>("discover");

  useEffect(() => {
    const sections = journeyStages
      .map((stage) => document.getElementById(stage.key))
      .filter((element): element is HTMLElement => element !== null);
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as JourneyKey);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-[230px_1fr] lg:gap-14">
      <aside className="hidden lg:block">
        <div className="sticky top-28">
          <p className="eyebrow">The journey</p>
          <ol className="relative mt-5 space-y-1 border-l border-line pl-4">
            {journeyStages.map((stage) => {
              const isActive = active === stage.key;
              return (
                <li key={stage.key} className="relative">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-[21px] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full transition-all duration-300",
                      isActive ? "scale-150 bg-brand-soft" : "bg-slate-700",
                    )}
                  />
                  <a
                    href={`#${stage.key}`}
                    onClick={() => setActive(stage.key)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "flex items-baseline gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors duration-300",
                      isActive ? "bg-brand/10 font-medium text-white" : "text-muted hover:bg-white/[0.03] hover:text-slate-200",
                    )}
                  >
                    <span className="font-mono text-xs text-faint">{stage.number}</span>
                    <span className="uppercase tracking-[0.1em]">{stage.label}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </aside>

      <div>
        {journeyStages.map((stage, index) => (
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
                <span className="h-px w-8 bg-brand/50" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">{stage.label}</span>
              </div>
              <h2
                id={`${stage.key}-title`}
                className="mt-4 text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl"
              >
                {stage.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-[1.0625rem]">{stage.summary}</p>
              <ul className="mt-5 grid gap-2.5">
                {stage.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-base leading-relaxed text-slate-300">
                    <Check aria-hidden="true" className="mt-[5px] h-4 w-4 shrink-0 text-brand-soft" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} y={22} className="mt-8">
              <Shot name={stage.shot} sizes="(min-width: 1024px) 780px, 100vw" />
            </Reveal>
          </section>
        ))}
      </div>
    </div>
  );
}
