import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

import { FeaturesShowcase } from "@/components/features/FeaturesShowcase";
import { Reveal } from "@/components/motion/Reveal";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { SectionHeading } from "@/components/site/SectionHeading";
import { otherSections } from "@/data/features";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Features",
  description:
    "The twelve features of DevLaunch: Field Explorer, Career Pathways, Toolkits, Installation Center, Environment Doctor, Environment Manager, Learning Roadmaps, Project Lab, Knowledge Center, AI Assistant, Progress Tracking and Reminders.",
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
            title="Twelve features, one desktop app."
            description="Discovery, setup, learning and building in one place. Everything on this page exists in the app today, and each limit is stated where it applies."
            gradientFrom={5}
          />
          <p className="mt-6 text-center text-sm text-faint">
            All screenshots are real, taken from the DevLaunch 1.1.0 development build.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8" aria-label="Feature list">
        <FeaturesShowcase />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <Reveal>
          <div className="panel relative overflow-hidden p-6 sm:p-8">
            <div className="relative grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
              <div>
                <p className="eyebrow">Also inside every release</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                  Fourteen sections in one workspace.
                </h2>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
                  Besides the twelve features above, the app has {otherSections.join(", ")}. Together they make up the 14 sections of the desktop app.
                </p>
              </div>
              <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {otherSections.map((section) => (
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
