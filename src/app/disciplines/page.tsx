import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { DisciplineExplorer } from "@/components/disciplines/DisciplineExplorer";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { SectionHeading } from "@/components/site/SectionHeading";
import { disciplines } from "@/data/disciplines";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "45 technical disciplines",
  description:
    "All 45 DevLaunch disciplines in six groups, from Data Science and Cybersecurity to Robotics and Civil Engineering. Search by skill, language or role.",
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
            title="All 45 disciplines, in one place."
            description="Search or filter the technical fields in the DevLaunch app. Each card shows what the field is about, the skills it needs, typical roles and how much learning content is behind it."
            gradientFrom={4}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <DisciplineExplorer disciplines={disciplines} initialQuery={initialQuery} />

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-white/[0.02] p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-white">Not sure how to pick?</h2>
            <p className="mt-1 text-base leading-relaxed text-muted">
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
