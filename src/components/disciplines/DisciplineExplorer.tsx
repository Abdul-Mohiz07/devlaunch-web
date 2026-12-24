"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, RotateCcw, Search, X } from "lucide-react";

import { disciplineCategories, type Discipline, type DisciplineCategory } from "@/data/disciplines";
import { cn } from "@/lib/utils";

type DisciplineExplorerProps = {
  disciplines: Discipline[];
  initialQuery?: string;
};

function DisciplineCard({ discipline }: { discipline: Discipline }) {
  const isEngineering = discipline.category === "Engineering";
  return (
    <article className="panel group flex h-full flex-col p-5 transition-colors duration-300 hover:border-line-strong sm:p-6">
      <span
        className={cn(
          "chip w-fit",
          isEngineering ? "border-sky/25 bg-sky/10 text-sky" : "border-brand/30 bg-brand/10 text-brand-soft",
        )}
      >
        {discipline.category}
      </span>
      <h2 className="mt-4 text-lg font-semibold tracking-tight text-white">{discipline.name}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{discipline.summary}</p>

      <div className="mt-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-faint">Typical tools</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {discipline.tools.map((tool) => (
            <span key={tool} className="rounded-md border border-line bg-white/[0.03] px-2 py-0.5 text-[11px] text-slate-300">
              {tool}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-faint">What you can learn</p>
        <ul className="mt-2 grid gap-1.5">
          {discipline.learn.map((item) => (
            <li key={item} className="flex items-start gap-2 text-[13px] leading-snug text-slate-300">
              <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brand-soft" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-5">
        <Link
          href="/docs/getting-started#choose-a-discipline"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-soft transition-colors hover:text-indigo-200"
        >
          How to choose a discipline
          <ArrowRight
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}

/** Searchable, filterable discipline catalog with animated filtering. */
export function DisciplineExplorer({ disciplines, initialQuery = "" }: DisciplineExplorerProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<"All" | DisciplineCategory>("All");
  const reduce = useReducedMotion();

  const normalized = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return disciplines.filter((discipline) => {
      if (category !== "All" && discipline.category !== category) return false;
      if (!normalized) return true;
      const haystack = [
        discipline.slug,
        discipline.name,
        discipline.category,
        discipline.summary,
        ...discipline.tools,
        ...discipline.learn,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [disciplines, category, normalized]);

  const reset = () => {
    setQuery("");
    setCategory("All");
  };

  return (
    <div>
      <div className="panel p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <label htmlFor="discipline-search" className="sr-only">
              Search disciplines, tools or skills
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint"
            />
            <input
              id="discipline-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search disciplines, tools or skills…"
              autoComplete="off"
              className="h-11 w-full rounded-xl border border-line bg-night/60 pl-10 pr-10 text-sm text-ink placeholder:text-faint transition-colors focus:border-brand/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft/60"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-faint transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>

          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-1.5">
            {disciplineCategories.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(item)}
                  className={cn(
                    "rounded-full border px-3.5 py-2 text-xs font-medium transition-colors duration-200",
                    active
                      ? "border-brand/50 bg-brand/20 text-white"
                      : "border-line bg-white/[0.02] text-muted hover:border-line-strong hover:text-white",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <p role="status" aria-live="polite" className="mt-4 text-xs text-faint">
          Showing {filtered.length} of {disciplines.length} published disciplines
          {category !== "All" ? ` in ${category}` : ""}
          {normalized ? ` for “${query.trim()}”` : ""}.
        </p>
      </div>

      {filtered.length > 0 ? (
        <motion.ul layout={!reduce} className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((discipline) => (
              <motion.li
                key={discipline.slug}
                layout={!reduce}
                initial={{ opacity: 0, scale: reduce ? 1 : 0.97, y: reduce ? 0 : 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <DisciplineCard discipline={discipline} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <div className="panel mt-6 flex flex-col items-center px-6 py-14 text-center" role="status" aria-live="polite">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-white/[0.03] text-faint">
            <Search aria-hidden="true" className="h-5 w-5" />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-white">No disciplines match your filters</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            Try a shorter search, a tool name such as “Python” or “AutoCAD”, or reset the filters to see all
            published disciplines.
          </p>
          <button type="button" onClick={reset} className="btn btn-secondary mt-6 h-10 px-4 text-sm">
            <RotateCcw aria-hidden="true" className="h-4 w-4" />
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
