"use client";

import Link from "next/link";
import { ArrowRight, Download, FileText } from "lucide-react";

import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/motion/Reveal";
import { reportedRelease, siteConfig } from "@/config/site";

export function DownloadCta() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 pb-8 sm:px-8">
      <Reveal>
        <div className="ring-gradient panel relative overflow-hidden px-6 py-12 text-center sm:px-12 sm:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0">
            <div className="bg-grid-fine mask-fade absolute inset-0 opacity-50" />
            <div className="absolute left-1/2 top-0 h-64 w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.35),transparent)] blur-2xl" />
            <div className="absolute bottom-0 right-10 h-40 w-40 rounded-full bg-sky/15 blur-3xl" />
          </div>

          <div className="relative">
            <p className="chip mx-auto border-amber/25 bg-amber/10 text-amber-100">
              Latest reported: v{reportedRelease.version} release candidate · v{reportedRelease.plannedStableVersion} planned
            </p>
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Ready to launch your technical career?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
              DevLaunch is a {siteConfig.platformLong} desktop application. Visit the download page for
              the current release status, system requirements and installation steps.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Magnetic strength={7}>
                <Link href="/download" className="btn btn-primary h-12 px-7 text-[0.95rem]">
                  <Download aria-hidden="true" className="h-[18px] w-[18px]" />
                  Go to download
                </Link>
              </Magnetic>
              <Link href="/docs/installation" className="btn btn-secondary h-12 px-6 text-[0.95rem]">
                <FileText aria-hidden="true" className="h-4 w-4" />
                Installation guide
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
