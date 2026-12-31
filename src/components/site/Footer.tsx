import Link from "next/link";

import { Logo } from "@/components/site/Logo";
import { footerNav, repoLinks, siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-line bg-night-2/50">
            <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div className="max-w-sm">
            <Link href="/" aria-label="DevLaunch — home" className="inline-flex rounded-lg">
              <Logo />
            </Link>
            <p className="mt-4 text-sm font-medium text-slate-200">{siteConfig.slogan}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              A Windows desktop app that takes beginners from zero experience to career-ready skills: discover a
              field, prepare your computer, install tools, learn, practise and build.
            </p>
            <p className="chip mt-5">Windows 10/11 · 64-bit</p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <li>
                <a href={repoLinks.desktop} target="_blank" rel="noopener noreferrer" className="text-slate-300 underline decoration-slate-500 underline-offset-4 hover:text-white">
                  GitHub: desktop app
                </a>
              </li>
              <li>
                <a href={repoLinks.website} target="_blank" rel="noopener noreferrer" className="text-slate-300 underline decoration-slate-500 underline-offset-4 hover:text-white">
                  GitHub: this website
                </a>
              </li>
            </ul>
          </div>

          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">{group.title}</h2>
              <ul className="mt-4 grid gap-2.5">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-0.5 text-sm text-slate-300 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} DevLaunch</p>
          <p>Discover. Install. Learn. Build.</p>
        </div>
      </div>
    </footer>
  );
}
