import Link from "next/link";

import { Logo } from "@/components/site/Logo";
import { footerNav, siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-line bg-night-2/50">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div className="max-w-sm">
            <Link href="/" aria-label="DevLaunch — home" className="inline-flex rounded-lg">
              <Logo />
            </Link>
            <p className="mt-4 text-sm font-medium text-slate-200">{siteConfig.slogan}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              A Windows-first IT and engineering career launch platform for beginners and students.
              Discover tools, install with confidence, learn with a roadmap and build real projects.
            </p>
            <p className="chip mt-5">Windows 10/11 · 64-bit</p>
          </div>

          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-faint">{group.title}</h2>
              <ul className="mt-4 grid gap-2.5">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-slate-300 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} DevLaunch. All rights reserved.</p>
          <p>Windows 10/11 · 64-bit desktop application · Discover. Install. Learn. Build.</p>
        </div>
      </div>
    </footer>
  );
}
