import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { journeyStages } from "@/data/journey";

/** The seven connected stages as one horizontal line, each stage handing over to the next. */
export function JourneyStrip() {
  return (
    <section id="journey" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading
        eyebrow="The whole journey"
        title="Discover. Prepare. Install. Learn. Practice. Build. Track."
        description="Most beginners juggle a career article, an install guide, a course platform and a notes app. DevLaunch connects those steps, so each stage hands over to the next."
        gradientFrom={0}
      />

      <Reveal className="mt-14">
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-7">
          {journeyStages.map((stage) => (
            <li key={stage.key} className="bg-night p-5 sm:last:col-span-2 xl:p-4 xl:last:col-span-1">
              <span className="font-mono text-xs text-brand-soft">{stage.number}</span>
              <h3 className="mt-3 text-sm font-semibold uppercase tracking-[0.1em] text-white">{stage.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{stage.title}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal delay={0.1} className="mt-8 flex justify-center">
        <Link
          href="/how-it-works"
          className="group inline-flex items-center gap-1.5 text-base font-medium text-brand-soft transition-colors hover:text-indigo-200"
        >
          See every stage in the real app
          <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </section>
  );
}
