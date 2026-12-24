"use client";

import Link from "next/link";
import { ArrowRight, Compass, FlaskConical, PackageCheck, Route } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { SectionHeading } from "@/components/site/SectionHeading";
import { journeyStages } from "@/data/journey";

const icons = [Compass, PackageCheck, Route, FlaskConical] as const;

/** Compact preview of the four-stage DevLaunch journey. */
export function JourneyStrip() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading
        eyebrow="How it works"
        title="From curious beginner to practical builder."
        description="Four clear stages connect everything in DevLaunch. Start with a discipline, install what you need, follow a roadmap and build real projects."
        gradientFrom={4}
      />

      <div className="relative mt-14">
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent lg:block"
        />
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
          {journeyStages.map((stage, index) => {
            const Icon = icons[index];
            return (
              <StaggerItem key={stage.key} className="h-full">
                <div className="panel group relative h-full p-5 transition-colors duration-300 hover:border-line-strong">
                  <div className="flex items-center justify-between">
                    <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-brand/30 bg-night-2 text-brand-soft transition-transform duration-300 group-hover:-translate-y-0.5">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-faint">{stage.number}</span>
                  </div>
                  <h3 className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-white">{stage.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{stage.summary}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>

      <Reveal delay={0.1} className="mt-9 flex justify-center">
        <Link
          href="/how-it-works"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand-soft transition-colors hover:text-indigo-200"
        >
          See the full journey
          <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </section>
  );
}
