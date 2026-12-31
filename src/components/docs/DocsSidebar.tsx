"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { docsNav } from "@/data/docs-nav";
import { cn } from "@/lib/utils";

type DocsSidebarProps = {
  /** Horizontal chip layout for small screens. */
  mobile?: boolean;
};

/** Documentation navigation with active state from the current route. */
export function DocsSidebar({ mobile = false }: DocsSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/docs" ? pathname === "/docs" : pathname === href || pathname.startsWith(`${href}/`);

  if (mobile) {
    return (
      <nav aria-label="Documentation sections" className="-mx-1 overflow-x-auto px-1 pb-1 no-scrollbar">
        <ul className="flex w-max gap-1.5">
          {docsNav.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    active
                      ? "border-indigo-300 bg-brand/30 text-white"
                      : "border-slate-400/60 bg-white/[0.02] text-slate-300 hover:text-white",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <nav aria-label="Documentation sections">
      <p className="eyebrow">Documentation</p>
      <ul className="mt-4 grid gap-1 border-l border-line pl-3">
        {docsNav.map((item) => {
          const active = isActive(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block rounded-lg px-3 py-2 text-sm transition-colors duration-200",
                  active
                    ? "border border-brand/30 bg-brand/12 font-medium text-white"
                    : "border border-transparent text-muted hover:bg-white/[0.03] hover:text-slate-200",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 rounded-xl border border-line bg-white/[0.02] p-3.5">
        <p className="text-sm font-medium text-slate-200">Looking for the app?</p>
        <p className="mt-1 text-sm leading-relaxed text-faint">Check the current release status and requirements.</p>
        <Link
          href="/download"
          className="mt-2.5 inline-flex text-sm font-medium text-brand-soft hover:text-indigo-200"
        >
          Go to download →
        </Link>
      </div>
    </nav>
  );
}
