"use client";

import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { cleanMarkdown, cn } from "@/lib/utils";

export type TimelineStage = "stable" | "release-candidate" | "planned" | "historical";

export type TimelineEntry = {
  version: string;
  stage: TimelineStage;
  dateLabel: string;
  title: string;
  notes: string[];
  installer?: { name: string; sizeLabel: string } | null;
  link?: string | null;
  verified: boolean;
};

const stageStyle: Record<TimelineStage, { label: string; badge: string; dot: string }> = {
  stable: {
    label: "Stable release",
    badge: "border-mint/30 bg-mint/10 text-emerald-100",
    dot: "bg-mint border-mint/40",
  },
  "release-candidate": {
    label: "Release candidate",
    badge: "border-amber/30 bg-amber/10 text-amber-100",
    dot: "bg-amber border-amber/40",
  },
  planned: {
    label: "Planned",
    badge: "border-sky/25 bg-sky/10 text-sky",
    dot: "bg-sky border-sky/40",
  },
  historical: {
    label: "Earlier version",
    badge: "border-line-strong bg-white/[0.03] text-slate-300",
    dot: "bg-slate-500 border-slate-500/40",
  },
};



/** Vertical release timeline. Newest release first. */
export function ChangelogTimeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="grid gap-0">
      {entries.map((entry, index) => {
        const style = stageStyle[entry.stage];
        return (
          <li key={`${entry.version}-${index}`} className="relative border-l border-line pb-8 pl-6 last:pb-0 sm:pl-8">
            <span
              aria-hidden="true"
              className={cn("absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-night", style.dot)}
            />
            <Reveal y={16} delay={Math.min(index * 0.05, 0.3)} amount={0.1}>
              <article className="panel p-5 transition-colors duration-300 hover:border-line-strong sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-mono text-lg font-semibold tracking-tight text-white">v{entry.version}</h2>
                  <span className={cn("chip", style.badge)}>{style.label}</span>
                  {!entry.verified ? (
                    <span className="chip border-line text-faint">Baseline record</span>
                  ) : null}
                  <span className="ml-auto text-sm text-faint">{entry.dateLabel}</span>
                </div>

                <p className="mt-2 text-base font-medium text-slate-200">{entry.title}</p>

                {entry.notes.length > 0 ? (
                  <ul className="mt-3 grid gap-1.5">
                    {entry.notes.map((note, noteIndex) => (
                      <li key={noteIndex} className="flex items-start gap-2.5 text-base leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-brand-soft" />
                        <span>{cleanMarkdown(note)}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                  {entry.installer ? (
                    <span className="inline-flex flex-wrap items-center gap-2 rounded-lg border border-line bg-night/50 px-2.5 py-1.5 font-mono text-xs text-slate-300">
                      {entry.installer.name}
                      <span className="text-faint">· {entry.installer.sizeLabel}</span>
                    </span>
                  ) : null}
                  {entry.link ? (
                    <a
                      href={entry.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-brand-soft hover:text-indigo-200"
                    >
                      Release page
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
