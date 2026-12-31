import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Download } from "lucide-react";

import { Journey } from "@/components/how/Journey";
import { Reveal } from "@/components/motion/Reveal";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { SectionHeading } from "@/components/site/SectionHeading";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How It Works",
  description:
    "See how DevLaunch works in four stages: Discover a technical discipline, Install the right tools with hardware checks, Learn with structured roadmaps and Build practical projects.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <>
      <section className="relative overflow-x-clip pb-12 pt-32 sm:pt-36">
        <AmbientBackground variant="hero" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            as="h1"
            eyebrow="How it works"
            title="Discover. Install. Learn. Build."
            description="DevLaunch turns a confusing start in tech into four clear stages. Each stage builds on the last, and each one is supported by the desktop app."
            gradientFrom={3}
          />
          <p className="mt-6 text-center text-sm text-faint">
            Visuals labelled as real screenshots are from the DevLaunch desktop app. Other visuals are illustrative previews.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <Journey />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <Reveal>
          <div className="ring-gradient panel relative overflow-hidden px-6 py-10 text-center sm:px-10 sm:py-12">
            <div aria-hidden="true" className="absolute left-1/2 top-0 h-52 w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.18),transparent)] blur-2xl" />
            <div className="relative">
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Start with one discipline. Build from there.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-[1.0625rem]">
                Explore the fields DevLaunch supports, then check the download page for the current release status.
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/disciplines" className="btn btn-primary h-12 px-6 text-sm">
                  <Compass aria-hidden="true" className="h-4 w-4" />
                  Explore disciplines
                </Link>
                <Link href="/download" className="btn btn-secondary h-12 px-6 text-sm">
                  <Download aria-hidden="true" className="h-4 w-4" />
                  Download status
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
