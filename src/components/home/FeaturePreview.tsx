"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { FeatureIconTile } from "@/components/features/FeatureIcon";
import { FeatureVisual } from "@/components/features/FeatureVisual";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { SectionHeading } from "@/components/site/SectionHeading";
import { features } from "@/data/features";

const previewSlugs = [
  "explore-disciplines",
  "tool-recommendations",
  "hardware-compatibility",
  "installation-center",
  "learning-roadmaps",
  "project-lab",
  "ai-assistant",
] as const;

const spans: Record<string, string> = {
  "explore-disciplines": "md:col-span-3",
  "tool-recommendations": "md:col-span-3",
  "hardware-compatibility": "md:col-span-2",
  "installation-center": "md:col-span-2",
  "learning-roadmaps": "md:col-span-2",
  "project-lab": "md:col-span-3",
  "ai-assistant": "md:col-span-3",
};

/** Bento preview of the main DevLaunch features. */
export function FeaturePreview() {
  const items = previewSlugs
    .map((slug) => features.find((feature) => feature.slug === slug))
    .filter((feature): feature is (typeof features)[number] => Boolean(feature));

  return (
    <section className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading
        eyebrow="Inside DevLaunch"
        title="Everything you need to start, in one desktop app."
        description="Ten focused features replace scattered tabs, guesswork and half-finished tutorials."
        gradientFrom={6}
      />

      <Stagger className="mt-14 grid gap-4 md:grid-cols-6" gap={0.07}>
        {items.map((feature) => (
          <StaggerItem key={feature.slug} className={spans[feature.slug] ?? "md:col-span-2"}>
            <Link href={`/features#${feature.slug}`} className="block h-full rounded-[1.25rem]">
              <SpotlightCard className="panel group flex h-full flex-col gap-4 p-5 transition-colors duration-300 hover:border-line-strong sm:p-6">
                <div className="flex items-start gap-3">
                  <FeatureIconTile icon={feature.icon} accent={feature.accent} />
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-white">{feature.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{feature.description}</p>
                  </div>
                </div>
                <div className="mt-auto">
                  <FeatureVisual kind={feature.visual} accent={feature.accent} />
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-soft opacity-80 transition-opacity group-hover:opacity-100">
                  Learn more
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
              </SpotlightCard>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>

      <div className="mt-10 flex justify-center">
        <Link
          href="/features"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand-soft transition-colors hover:text-indigo-200"
        >
          View all ten features
          <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
