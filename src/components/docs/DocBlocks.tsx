import Link from "next/link";
import { ArrowLeft, ArrowRight, Info, Lightbulb, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

import { docsNav } from "@/data/docs-nav";
import { cn } from "@/lib/utils";

/** Page heading for documentation articles. */
export function DocHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: ReactNode }) {
  return (
    <header>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-[2.5rem] sm:leading-[1.1]">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{lead}</p>
    </header>
  );
}

/** Article section with a stable anchor id. */
export function DocSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-28">
      <h2 id={id} className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
        {title}
      </h2>
      <div className="prose-doc mt-3">{children}</div>
    </section>
  );
}

const calloutStyles = {
  info: { border: "border-sky/25 bg-sky/[0.06]", icon: "text-sky", Icon: Info },
  warn: { border: "border-amber/30 bg-amber/[0.06]", icon: "text-amber", Icon: TriangleAlert },
  tip: { border: "border-mint/25 bg-mint/[0.06]", icon: "text-mint", Icon: Lightbulb },
} as const;

/** Highlighted note inside a documentation article. */
export function Callout({
  tone = "info",
  title,
  children,
}: {
  tone?: keyof typeof calloutStyles;
  title?: string;
  children: ReactNode;
}) {
  const style = calloutStyles[tone];
  const Icon = style.Icon;
  return (
    <div className={cn("flex items-start gap-3 rounded-xl border p-4 text-base leading-relaxed text-slate-300 sm:p-5", style.border)}>
      <Icon aria-hidden="true" className={cn("mt-[5px] h-4 w-4 shrink-0", style.icon)} />
      <div>
        {title ? <p className="mb-1 font-semibold text-slate-100">{title}</p> : null}
        {children}
      </div>
    </div>
  );
}

/** Previous and next article links at the end of a documentation page. */
export function DocsPager({ path }: { path: string }) {
  const index = docsNav.findIndex((item) => item.href === path);
  const prev = index > 0 ? docsNav[index - 1] : null;
  const next = index >= 0 && index < docsNav.length - 1 ? docsNav[index + 1] : null;

  return (
    <nav aria-label="Documentation pagination" className="mt-14 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
      {prev ? (
        <Link
          href={prev.href}
          className="panel group flex items-center gap-3 p-4 transition-colors hover:border-line-strong"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0 text-faint transition-transform group-hover:-translate-x-0.5" />
          <span>
            <span className="block text-xs uppercase tracking-[0.12em] text-faint">Previous</span>
            <span className="block text-base font-medium text-slate-100">{prev.label}</span>
          </span>
        </Link>
      ) : (
        <span aria-hidden="true" />
      )}
      {next ? (
        <Link
          href={next.href}
          className="panel group flex items-center justify-end gap-3 p-4 text-right transition-colors hover:border-line-strong"
        >
          <span>
            <span className="block text-xs uppercase tracking-[0.12em] text-faint">Next</span>
            <span className="block text-base font-medium text-slate-100">{next.label}</span>
          </span>
          <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-faint transition-transform group-hover:translate-x-0.5" />
        </Link>
      ) : null}
    </nav>
  );
}
