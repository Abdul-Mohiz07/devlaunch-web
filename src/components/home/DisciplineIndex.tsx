import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { disciplineGroups, disciplines } from "@/data/disciplines";

/** All 45 discipline names, grouped, as plain links. Works without JavaScript. */
export function DisciplineIndex() {
  return (
    <section id="disciplines" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading
        eyebrow="45 disciplines"
        title="Computing, data, IT and engineering, in one catalogue."
        description="Every name below has a learning path in the app. Choose one to see its skills, roles and how much content stands behind it."
        gradientFrom={3}
      />

      <Reveal className="mt-14">
        <div className="grid gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
          {disciplineGroups.map((group) => {
            const items = disciplines.filter((discipline) => discipline.group === group);
            return (
              <div key={group}>
                <h3 className="flex items-baseline justify-between border-b border-line pb-2.5 text-base font-semibold text-white">
                  {group}
                  <span className="font-mono text-xs font-normal text-faint">{items.length}</span>
                </h3>
                <ul className="mt-3 grid gap-0.5">
                  {items.map((discipline) => (
                    <li key={discipline.slug}>
                      <Link
                        href={`/disciplines?field=${encodeURIComponent(discipline.name)}`}
                        className="-mx-2 flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm text-slate-300 transition-colors hover:bg-white/[0.04] hover:text-white"
                      >
                        {discipline.name}
                        {discipline.edition === "full" ? (
                          <span className="shrink-0 text-xs font-medium uppercase tracking-[0.06em] text-indigo-300">Full depth</span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 flex justify-center">
        <Link href="/disciplines" className="btn btn-secondary h-11 px-5 text-sm">
          Search and filter all 45
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </Reveal>
    </section>
  );
}
