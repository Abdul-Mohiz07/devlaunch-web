import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

import { FeaturesShowcase } from "@/components/features/FeaturesShowcase";
import { Reveal } from "@/components/motion/Reveal";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { SectionHeading } from "@/components/site/SectionHeading";
import { secondarySections } from "@/data/features";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Features",
  description:
    "Explore DevLaunch features: technical disciplines, six-dimensional tool recommendations, hardware compatibility, the Installation Center, Environment Doctor, learning roadmaps, Project Lab, Knowledge Center, AI Assistant and career progress.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <section className="relative overflow-x-clip pb-12 pt-32 sm:pt-36">
        <AmbientBackground variant="hero" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Features"
            title="Built to take you from curious to capable."
            description="DevLaunch brings discovery, setup, learning and building into one focused desktop app. Every feature exists to remove one more reason to stop."
            gradientFrom={5}
          />
          <p className="mt-6 text-center text-xs text-faint">
            Visuals labelled as real screenshots are from the DevLaunch desktop app. Other visuals are illustrative previews.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8" aria-label="Feature list">
        <FeaturesShowcase />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <Reveal>
          <div className="panel relative overflow-hidden p-6 sm:p-8">
            <div aria-hidden="true" className="absolute -right-16 -top-20 h-48 w-48 rounded-full bg-sky/10 blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
              <div>
                <p className="eyebrow">Also inside every release</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                  Fourteen sections in one workspace.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                  Alongside the features above, DevLaunch includes {secondarySections.join(", ")}.
                  Together they make up the 14 application sections of the desktop app.
                </p>
              </div>
              <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {secondarySections.map((section) => (
                  <li
                    key={section}
                    className="flex items-center justify-between rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-sm text-slate-200"
                  >
                    {section}
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-soft" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/download" className="btn btn-primary h-12 px-6 text-sm">
            <Download aria-hidden="true" className="h-4 w-4" />
            Download DevLaunch
          </Link>
          <Link href="/how-it-works" className="btn btn-secondary h-12 px-6 text-sm">
            See how it works
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
