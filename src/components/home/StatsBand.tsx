"use client";

import { Counter } from "@/components/motion/Counter";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { siteConfig } from "@/config/site";

const stats = [
  {
    value: siteConfig.counts.disciplines,
    suffix: "+",
    label: "Technical disciplines",
    detail: "Across computing and engineering",
  },
  {
    value: siteConfig.counts.sections,
    suffix: "",
    label: "Application sections",
    detail: "One workspace from first look to first project",
  },
  {
    value: siteConfig.counts.scoreDimensions,
    suffix: "",
    label: "Dimensions in every score",
    detail: "Recommendations you can understand, not a random list",
  },
] as const;

/** Feature-based product numbers. No download counts, ratings or testimonials. */
export function StatsBand() {
  return (
    <section aria-label="DevLaunch at a glance" className="relative mx-auto max-w-6xl px-5 sm:px-8">
      <Stagger className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" gap={0.08}>
        {stats.map((stat) => (
          <StaggerItem key={stat.label}>
            <div className="panel h-full p-5">
              <p className="font-mono text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm font-medium text-slate-200">{stat.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-faint">{stat.detail}</p>
            </div>
          </StaggerItem>
        ))}
        <StaggerItem>
          <div className="panel relative h-full overflow-hidden p-5">
            <div aria-hidden="true" className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-brand/20 blur-2xl" />
            <p className="relative font-mono text-3xl font-semibold tracking-tight text-ink sm:text-4xl">x64</p>
            <p className="relative mt-2 text-sm font-medium text-slate-200">Windows 10/11 desktop app</p>
            <p className="relative mt-1 text-xs leading-relaxed text-faint">A native desktop workflow for 64-bit Windows</p>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
}
