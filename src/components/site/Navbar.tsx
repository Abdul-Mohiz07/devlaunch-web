"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";

import { Logo } from "@/components/site/Logo";
import { primaryNav } from "@/config/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Store the route the menu was opened on. A route change closes it without an effect.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const setOpen = (next: boolean) => setOpenPath(next ? pathname : null);
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 14);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Primary"
        className={cn(
          "mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-2xl px-3 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 sm:px-4",
          solid
            ? "glass-strong shadow-[0_20px_50px_-28px_rgba(0,0,0,0.9)]"
            : "border border-transparent bg-transparent",
        )}
      >
        <Link
          href="/"
          aria-label="DevLaunch — home"
          className="flex items-center rounded-lg px-1.5 py-1"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {primaryNav.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href} className="relative">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative block whitespace-nowrap rounded-lg px-2.5 py-2 text-[0.875rem] font-medium transition-colors duration-200 xl:px-3 xl:text-[0.9375rem]",
                    active ? "text-white" : "text-muted hover:text-ink",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId={reduce ? undefined : "nav-active-pill"}
                      className="absolute inset-0 rounded-lg border border-white/10 bg-white/[0.07]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/download"
            className="btn btn-primary h-9 px-3.5 text-sm sm:px-4"
            aria-label="Download DevLaunch"
          >
            <Download aria-hidden="true" className="h-4 w-4" />
            <span>
              {/* "DevLaunch" is dropped only where space is tight: phones, and 1024-1279px where all six links show. */}
              Download<span className="hidden sm:inline lg:hidden xl:inline"> DevLaunch</span>
            </span>
          </Link>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface/60 text-ink transition-colors hover:border-line-strong hover:bg-surface-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="glass-strong mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl lg:hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0, y: -8 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, height: "auto", y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="grid gap-1 p-3">
              {primaryNav.map((item, index) => {
                const active = isActive(item.href);
                return (
                  <motion.li
                    key={item.href}
                    initial={reduce ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduce ? 0 : 0.04 * index + 0.05, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                        active
                          ? "border border-white/10 bg-white/[0.07] text-white"
                          : "border border-transparent text-slate-300 hover:bg-white/[0.04] hover:text-white",
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-faint" />
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <div className="border-t border-line px-3 pb-3 pt-3">
              <Link
                href="/download"
                onClick={() => setOpen(false)}
                className="btn btn-primary h-12 w-full text-base"
              >
                <Download aria-hidden="true" className="h-4 w-4" />
                Download for Windows
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
