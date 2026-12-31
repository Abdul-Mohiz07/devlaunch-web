import { Check, Info } from "lucide-react";

import { FeatureIconTile } from "@/components/features/FeatureIcon";
import { Shot } from "@/components/product/Shot";
import { features } from "@/data/features";
import { cn } from "@/lib/utils";

/** All twelve features. Each has a stable anchor id for deep links. */
export function FeaturesShowcase() {
  return (
    <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
      {features.map((feature, index) => {
        const flip = index % 2 === 1;
        return (
          <li key={feature.slug} id={feature.slug} className="scroll-mt-28 bg-night p-6 sm:p-9">
            <article
              className={cn(
                "grid gap-8 lg:items-center lg:gap-12",
                feature.shot ? "lg:grid-cols-2" : "lg:grid-cols-[minmax(0,640px)]",
              )}
            >
              <div className={cn(flip && feature.shot && "lg:order-2")}>
                <div className="flex items-center gap-3">
                  <FeatureIconTile icon={feature.icon} />
                  <span className="font-mono text-xs text-faint">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white">{feature.title}</h2>
                <p className="mt-1.5 text-base font-medium text-brand-soft">{feature.short}</p>
                <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-muted">{feature.description}</p>
                <ul className="mt-4 grid gap-2">
                  {feature.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-base leading-relaxed text-slate-300">
                      <Check aria-hidden="true" className="mt-[5px] h-4 w-4 shrink-0 text-brand-soft" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                {feature.note ? (
                  <p className="mt-4 flex items-start gap-2 rounded-lg border border-line bg-white/[0.02] px-3.5 py-2.5 text-sm leading-relaxed text-muted">
                    <Info aria-hidden="true" className="mt-[5px] h-3.5 w-3.5 shrink-0 text-sky" />
                    {feature.note}
                  </p>
                ) : null}
              </div>
              {feature.shot ? (
                <div className={cn(flip && "lg:order-1")}>
                  <Shot name={feature.shot} sizes="(min-width: 1024px) 560px, 100vw" />
                </div>
              ) : null}
            </article>
          </li>
        );
      })}
    </ol>
  );
}
