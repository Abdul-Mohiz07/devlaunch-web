"use client";

import Link from "next/link";
import { ArrowRight, Cpu, GraduationCap, Layers } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { siteConfig } from "@/config/site";
import { disciplines } from "@/data/disciplines";

const sampleSlugs = [
  "data-science",
  "web-development",
  "cybersecurity",
  "robotics",
  "embedded-systems",
  "ui-ux-design",
  "machine-learning",
  "industrial-engineering",
];

export function DisciplinesTeaser() {
  const sample = sampleSlugs
    .map((slug) => disciplines.find((discipline) => discipline.slug === slug))
    .filter((item): item is (typeof disciplines)[number] => Boolean(item));

  return (
    <section className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Disciplines"
            title="One platform. About 45 technical paths."
            description="Not sure where to begin? Browse the fields DevLaunch supports, see what each one involves and compare them before you commit."
            gradientFrom={5}
          />
          <Reveal delay={0.15} className="mt-7">
            <ul className="grid gap-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <GraduationCap aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-soft" />
                Beginner-friendly introductions for every field
              </li>
              <li className="flex items-start gap-2.5">
                <Layers aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
                Relevant software examples and what you can learn
              </li>
              <li className="flex items-start gap-2.5">
                <Cpu aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-violet" />
                Hardware-aware paths that respect your PC
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="mt-8">
            <Link
              href="/disciplines"
              className="btn btn-secondary h-11 px-5 text-sm"
            >
              Explore disciplines
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="panel relative overflow-hidden p-5 sm:p-6">
            <div aria-hidden="true" className="absolute -right-16 -top-20 h-48 w-48 rounded-full bg-violet/15 blur-3xl" />
            <div className="relative flex items-center justify-between">
              <p className="eyebrow">Supported fields</p>
              <span className="chip">{siteConfig.counts.disciplines}+ disciplines</span>
            </div>
            <ul className="relative mt-5 grid gap-2 sm:grid-cols-2">
              {sample.map((discipline) => (
                <li key={discipline.slug}>
                  <Link
                    href={`/disciplines?field=${discipline.slug}`}
                    className="group flex h-full items-center justify-between gap-2 rounded-xl border border-line bg-white/[0.02] px-3.5 py-3 transition-colors hover:border-brand/35 hover:bg-brand/[0.07]"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-slate-100">{discipline.name}</span>
                      <span className="block truncate text-[11px] text-faint">
                        {discipline.category === "Engineering" ? "Engineering" : "Computer Science & Software"}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-faint transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-brand-soft"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="relative mt-4 text-xs text-faint">
              Showing a sample. The website catalog lists 24 fields; the desktop app supports about 45.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
