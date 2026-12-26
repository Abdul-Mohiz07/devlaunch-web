"use client";

import Image from "next/image";
import { Check } from "lucide-react";

import { FeatureIconTile } from "@/components/features/FeatureIcon";
import { FeatureVisual } from "@/components/features/FeatureVisual";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { features } from "@/data/features";

/** Full feature showcase. Each card has a stable anchor id for deep links. */
export function FeaturesShowcase() {
  return (
    <Stagger className="grid gap-4 lg:grid-cols-2" gap={0.06}>
      {features.map((feature, index) => {
        const wide = feature.span === "wide";
        return (
          <StaggerItem key={feature.slug} className={wide ? "lg:col-span-2" : "h-full"}>
            <div id={feature.slug} className="h-full scroll-mt-28">
              <SpotlightCard className="panel group h-full p-6 transition-colors duration-300 hover:border-line-strong sm:p-7">
                <div
                  className={
                    wide
                      ? "grid h-full gap-6 md:grid-cols-[1.05fr_1fr] md:items-center"
                      : "flex h-full flex-col gap-5"
                  }
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <FeatureIconTile icon={feature.icon} accent={feature.accent} />
                      <span className="font-mono text-xs text-faint">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h2 className="mt-4 text-xl font-semibold tracking-tight text-white sm:text-[1.35rem]">
                      {feature.title}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-brand-soft/90">{feature.short}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{feature.description}</p>
                    <ul className="mt-4 grid gap-2">
                      {feature.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-slate-300">
                          <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-soft" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={wide ? "" : "mt-auto"}>
                    {feature.screenshot ? (
                      <div>
                        <Image
                          src={feature.screenshot.src}
                          alt={feature.screenshot.alt}
                          width={1320}
                          height={860}
                          sizes="(min-width: 1024px) 560px, 100vw"
                          className="h-auto w-full rounded-xl border border-line"
                        />
                        <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-faint">Real screenshot</p>
                      </div>
                    ) : (
                      <FeatureVisual kind={feature.visual} accent={feature.accent} />
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
