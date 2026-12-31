import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { SectionHeading } from "@/components/site/SectionHeading";
import { faqItems } from "@/data/faq";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about DevLaunch: what it is, price, Windows support, the 45 disciplines, installation approval, offline use, where progress is stored, AI keys, reminders, review status and how to download it.",
  path: "/faq",
});

export default function FaqPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <section className="relative overflow-x-clip pb-12 pt-32 sm:pt-36">
        <AmbientBackground variant="hero" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            as="h1"
            eyebrow="FAQ"
            title="Questions beginners ask first."
            description="Straight answers about how DevLaunch works, what it needs and what it does with your data."
            gradientFrom={2}
          />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 sm:px-8">
        <FaqAccordion items={faqItems} />

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-white/[0.02] p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-white">Still have a question?</h2>
            <p className="mt-1 text-base leading-relaxed text-muted">
              Read the documentation or check the available contact channels.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link href="/docs" className="btn btn-secondary h-10 px-4 text-sm">
              Documentation
            </Link>
            <Link href="/contact" className="btn btn-ghost h-10 px-4 text-sm">
              Contact
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
