import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";

import { DisciplineExplorer } from "@/components/disciplines/DisciplineExplorer";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { SectionHeading } from "@/components/site/SectionHeading";
import { siteConfig } from "@/config/site";
import { disciplines } from "@/data/disciplines";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Supported Disciplines",
  description:
    "Explore technical disciplines supported by DevLaunch, from Data Science and Cybersecurity to Robotics and Mechatronics. See typical tools and what you can learn in each field.",
  path: "/disciplines",
});

type DisciplinesPageProps = {
  searchParams: Promise<{ field?: string | string[] }>;
};

export default async function DisciplinesPage({ searchParams }: DisciplinesPageProps) {
  const params = await searchParams;
  const initialQuery = typeof params.field === "string" ? params.field : "";

  return (
    <>
      <section className="relative overflow-x-clip pb-10 pt-32 sm:pt-36">
        <AmbientBackground variant="hero" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Disciplines"
            title="Find the field that fits you."
            description="Explore the technical fields DevLaunch supports. Each card shows what the field is about, typical tools and what you can learn as a beginner."
            gradientFrom={4}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-xs leading-relaxed text-muted">
          <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
          <p>
            The desktop app supports about {siteConfig.counts.disciplines} technical disciplines. This explorer
            lists the {disciplines.length} disciplines published in the website catalog so far. Tools shown are
            typical examples for each field, not a complete list.
          </p>
        </div>

        <DisciplineExplorer disciplines={disciplines} initialQuery={initialQuery} />

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-white/[0.02] p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-white">Not sure how to pick?</h2>
            <p className="mt-1 text-sm text-muted">
              The Getting Started guide walks through choosing a discipline and reading your first recommendations.
            </p>
          </div>
          <Link href="/docs/getting-started" className="btn btn-secondary h-10 shrink-0 px-4 text-sm">
            Read Getting Started
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
