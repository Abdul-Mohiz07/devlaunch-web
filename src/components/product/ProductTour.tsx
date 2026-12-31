"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight } from "lucide-react";

import { Shot } from "@/components/product/Shot";
import { SectionHeading } from "@/components/site/SectionHeading";
import type { ScreenshotKey } from "@/config/screenshots";
import { cn } from "@/lib/utils";

type Stop = {
  id: string;
  label: string;
  shot: ScreenshotKey;
  title: string;
  body: string;
  anchor: string;
};

const stops: Stop[] = [
  {
    id: "explore",
    label: "Explore",
    shot: "fields",
    title: "See what a field is before you commit to it.",
    body: "Field Explorer lists all 45 disciplines with what professionals do, the skills and languages involved, typical roles, beginner difficulty and the hardware a field expects.",
    anchor: "field-explorer",
  },
  {
    id: "prepare",
    label: "Prepare",
    shot: "toolkits",
    title: "Know which tools you need, and whether your PC can run them.",
    body: "A toolkit for each discipline explains why every tool matters, names alternatives and checks your hardware before you download anything.",
    anchor: "toolkits",
  },
  {
    id: "install",
    label: "Install",
    shot: "install",
    title: "Install through a queue you approve.",
    body: "Prepare an install, read the exact command, then approve it. Jobs run one after another and you can cancel or retry them.",
    anchor: "installation-center",
  },
  {
    id: "learn",
    label: "Learn",
    shot: "roadmap",
    title: "Follow a six-level path for your discipline.",
    body: "From Orientation to Expert, with estimated hours, milestones and a forecast based on your weekly study goal.",
    anchor: "learning-roadmaps",
  },
  {
    id: "practice",
    label: "Practice",
    shot: "practice",
    title: "Practise in every lesson, then check yourself.",
    body: "Exercises say how you will know you are right. A quiz follows, you need 70 percent, and you can repeat it as often as you like.",
    anchor: "learning-roadmaps",
  },
  {
    id: "build",
    label: "Build",
    shot: "projects",
    title: "Finish projects you can show.",
    body: "Every project has milestones, a testing checklist and the skills it trains. Link your own GitHub repository and keep notes.",
    anchor: "project-lab",
  },
  {
    id: "assistant",
    label: "Ask",
    shot: "assistant",
    title: "Ask for help that knows your setup.",
    body: "The AI Assistant uses your fields, hardware and diagnostics as context. It needs your own provider key; everything else works without one.",
    anchor: "ai-assistant",
  },
];

/** Tabbed tour of the real app: one real screenshot per area. */
export function ProductTour() {
  const [active, setActive] = useState(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % stops.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + stops.length) % stops.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = stops.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };

  const stop = stops[active];

  return (
    <section id="inside" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading
        eyebrow="Inside DevLaunch"
        title="The actual app, one stage at a time."
        description="Every image below is a real screenshot of the desktop app, not a mockup."
        gradientFrom={2}
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[230px_1fr] lg:gap-10">
        <div
          role="tablist"
          aria-label="DevLaunch areas"
          aria-orientation="vertical"
          className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {stops.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  refs.current[index] = node;
                }}
                role="tab"
                id={`${base}-tab-${item.id}`}
                aria-selected={selected}
                aria-controls={`${base}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => move(event, index)}
                className={cn(
                  "flex shrink-0 items-baseline gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
                  selected
                    ? "border-brand/50 bg-brand/15 font-medium text-white"
                    : "border-transparent text-muted hover:bg-white/[0.04] hover:text-slate-200",
                )}
              >
                <span className="font-mono text-xs text-faint">{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </button>
            );
          })}
        </div>

        <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${stop.id}`} tabIndex={0} className="min-w-0 rounded-xl">
          <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">{stop.title}</h3>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-[1.0625rem]">{stop.body}</p>
          <Link
            href={`/features#${stop.anchor}`}
            className="mt-3 inline-flex items-center gap-1 text-base font-medium text-brand-soft hover:text-indigo-200"
          >
            Read more about this feature
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
          <Shot name={stop.shot} className="mt-6" sizes="(min-width: 1024px) 820px, 100vw" />
        </div>
      </div>
    </section>
  );
}
