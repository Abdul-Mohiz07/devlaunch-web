"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { RotateCcw, Search, X } from "lucide-react";

import { disciplineGroups, type Discipline, type DisciplineGroup } from "@/data/disciplines";
import { cn } from "@/lib/utils";

type DisciplineExplorerProps = {
  disciplines: Discipline[];
  initialQuery?: string;
};

const difficultyLabel = { low: "Gentle start", moderate: "Moderate", high: "Demanding" } as const;

function DisciplineCard({ discipline }: { discipline: Discipline }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-line bg-white/[0.02] p-5 transition-colors hover:border-line-strong">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold tracking-tight text-white">{discipline.name}</h3>
        <span
          className={cn(
            "shrink-0 rounded-md border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em]",
            discipline.edition === "full" ? "border-brand/40 bg-brand/15 text-indigo-200" : "border-line text-faint",
          )}
        >
          {discipline.edition === "full" ? "Full depth" : "Compact"}
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">{discipline.summary}</p>
      <dl className="mt-4 grid gap-2.5 text-xs">
        <div>
          <dt className="font-semibold uppercase tracking-[0.12em] text-faint">Key skills</dt>
          <dd className="mt-1 text-slate-300">{discipline.skills.join(" · ")}</dd>
        </div>
        <div>
          <dt className="font-semibold uppercase tracking-[0.12em] text-faint">Typical roles</dt>
          <dd className="mt-1 text-slate-300">{discipline.careers.join(" · ")}</dd>
        </div>
      </dl>
      <p className="mt-auto pt-4 font-mono text-[11px] text-faint">
        {discipline.modules} modules · {discipline.projects} projects · {difficultyLabel[discipline.difficulty]} for beginners
      </p>
    </article>
  );
}

/** Searchable, filterable catalogue of all 45 disciplines. */
export function DisciplineExplorer({ disciplines, initialQuery = "" }: DisciplineExplorerProps) {
  const [query, setQuery] = useState(initialQuery);
  const [group, setGroup] = useState<"All" | DisciplineGroup>("All");

  const normalized = query.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      disciplines.filter((discipline) => {
        if (group !== "All" && discipline.group !== group) return false;
        if (!normalized) return true;
        return [discipline.name, discipline.group, discipline.summary, ...discipline.skills, ...discipline.languages, ...discipline.careers]
          .join(" ")
          .toLowerCase()
          .includes(normalized);
      }),
    [disciplines, group, normalized],
  );

  const reset = () => {
    setQuery("");
    setGroup("All");
  };

  const visibleGroups = disciplineGroups.filter((name) => filtered.some((discipline) => discipline.group === name));

  return (
    <div>
      <div className="rounded-xl border border-line bg-white/[0.02] p-4 sm:p-5">
        <div className="relative w-full lg:max-w-md">
          <label htmlFor="discipline-search" className="sr-only">
            Search disciplines, skills, languages or roles
          </label>
          <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input
            id="discipline-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a field, skill, language or role…"
            autoComplete="off"
            className="h-11 w-full rounded-xl border border-line bg-night/60 pl-10 pr-10 text-sm text-ink placeholder:text-faint focus:border-brand/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft/60"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-faint hover:bg-white/[0.06] hover:text-white"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>

        <div role="group" aria-label="Filter by group" className="mt-4 flex flex-wrap gap-1.5">
          {(["All", ...disciplineGroups] as const).map((item) => {
            const active = group === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setGroup(item)}
                className={cn(
                  "rounded-full border px-3.5 py-2 text-xs font-medium transition-colors",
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

        <p role="status" aria-live="polite" className="mt-4 text-xs text-faint">
          Showing {filtered.length} of {disciplines.length} disciplines
          {group !== "All" ? ` in ${group}` : ""}
          {normalized ? ` matching “${query.trim()}”` : ""}.
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-10 grid gap-12">
          {visibleGroups.map((name) => {
            const items = filtered.filter((discipline) => discipline.group === name);
            return (
              <section key={name} aria-labelledby={`group-${name.replace(/\W+/g, "-")}`}>
                <h2 id={`group-${name.replace(/\W+/g, "-")}`} className="flex items-baseline gap-3 text-lg font-semibold tracking-tight text-ink">
                  {name}
                  <span className="font-mono text-xs font-normal text-faint">{items.length}</span>
                </h2>
                <ul className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {items.map((discipline) => (
                    <li key={discipline.slug}>
                      <DisciplineCard discipline={discipline} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center rounded-xl border border-line px-6 py-14 text-center" role="status" aria-live="polite">
          <h2 className="text-lg font-semibold text-white">No disciplines match</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            Try a shorter search, or a skill such as “Python” or “CAD”. Reset the filters to see all 45 disciplines.
          </p>
          <button type="button" onClick={reset} className="btn btn-secondary mt-6 h-10 px-4 text-sm">
            <RotateCcw aria-hidden="true" className="h-4 w-4" />
            Reset filters
          </button>
        </div>
      )}
      <p className="mt-10 text-xs text-faint">
        Facts come from the app&apos;s field catalogue.{" "}
        <Link href="/learning-content" className="text-brand-soft underline underline-offset-4 hover:text-indigo-200">
          What “Full depth” and “Compact” mean
        </Link>
        .
      </p>
    </div>
  );
}
