import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Callout, DocHeader, DocSection, DocsPager } from "@/components/docs/DocBlocks";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Getting Started",
  description:
    "Learn what DevLaunch is, what it does, how to choose a technical discipline and how to read and use its tool recommendations.",
  path: "/docs/getting-started",
});

export default function GettingStartedPage() {
  return (
    <article>
      <DocHeader
        eyebrow="Getting Started"
        title="Getting started with DevLaunch"
        lead="DevLaunch takes you from “I want to work in tech” to a clear plan: a discipline, the right tools, a learning roadmap and real projects."
      />

      <div className="prose-doc mt-10 grid gap-10">
        <DocSection id="what-is-devlaunch" title="What DevLaunch is">
          <p>
            DevLaunch is a Windows desktop application and career launch platform for people entering IT and
            engineering. Its slogan is <strong>{siteConfig.slogan}</strong>.
          </p>
          <p>
            You pick a technical discipline. DevLaunch then helps you discover relevant software, understand
            whether your computer can run it, install supported tools through reviewed recipes, follow learning
            roadmaps, and build practical projects.
          </p>
          <p>It is built for beginners and students. No previous professional experience is assumed.</p>
        </DocSection>

        <DocSection id="what-it-does" title="What it does">
          <ul>
            <li>
              <strong>Explore disciplines.</strong> Browse about {siteConfig.counts.disciplines} technical fields and
              learn what each one involves in plain language.
            </li>
            <li>
              <strong>Recommend tools.</strong> Get software suggestions with a six-dimensional score instead of a
              random list.
            </li>
            <li>
              <strong>Check hardware.</strong> See whether a tool can reasonably run on your PC, and when a lighter
              or cloud option is a better start.
            </li>
            <li>
              <strong>Install with guidance.</strong> Install supported software through reviewed installation
              recipes with your explicit approval.
            </li>
            <li>
              <strong>Learn and build.</strong> Follow structured roadmaps, track progress, find resources, ask the
              AI Assistant and complete practical projects.
            </li>
          </ul>
        </DocSection>

        <DocSection id="choose-a-discipline" title="How to choose a discipline">
          <p>
            A discipline is the field you want to enter, such as Data Science, Web Development, Cybersecurity or
            Robotics. You do not need to pick the perfect one on your first day.
          </p>
          <ol>
            <li>
              <strong>Open Field Explorer.</strong> It lists the technical disciplines DevLaunch supports.
            </li>
            <li>
              <strong>Read the introduction for each field.</strong> Ask yourself: does this kind of work sound
              interesting enough to spend a few months on it?
            </li>
            <li>
              <strong>Compare two or three options.</strong> If you are moving from another career, Career Switcher
              and My Career Paths help you relate a new field to what you already know.
            </li>
            <li>
              <strong>Start with one.</strong> Select the discipline you want to explore first. You can switch to
              another path later.
            </li>
          </ol>
          <div className="not-prose mt-5">
            <Callout tone="tip" title="A useful rule for beginners">
              Pick the discipline that interests you most right now, not the one that sounds most impressive. You
              can browse all {siteConfig.counts.disciplines}+ fields on the{" "}
              <Link href="/disciplines">disciplines page</Link> before you decide.
            </Callout>
          </div>
        </DocSection>

        <DocSection id="tool-recommendations" title="How to use tool recommendations">
          <p>
            Once a discipline is selected, DevLaunch recommends tools for it. Each recommendation is scored across
            six dimensions, so you can see why a tool is suggested. The score considers career relevance, hardware
            compatibility, your preferences, your experience level and learning value.
          </p>
          <ol>
            <li>
              <strong>Open Toolkits.</strong> This is where the recommended tools for your discipline are grouped.
            </li>
            <li>
              <strong>Read the beginner-friendly explanation.</strong> Every tool should have a clear reason for
              being on your list.
            </li>
            <li>
              <strong>Check hardware compatibility.</strong> If a tool needs more memory or a GPU than your PC has,
              look for the lighter or cloud alternative that DevLaunch suggests.
            </li>
            <li>
              <strong>Install only what you need now.</strong> In Installation Center, review the installation
              recipe and approve it when you are ready. Nothing installs without your approval.
            </li>
          </ol>
        </DocSection>

        <DocSection id="first-steps" title="Your first steps in the app">
          <ol>
            <li>Open DevLaunch and check the Overview section.</li>
            <li>Choose a discipline in Field Explorer.</li>
            <li>Review your first two or three recommended tools in Toolkits.</li>
            <li>Run Environment Doctor to see the current state of your development environment.</li>
            <li>Open Learning Roadmaps and look at the first stage of your discipline.</li>
            <li>Install one core tool through Installation Center with your approval.</li>
            <li>Complete the first stage, then try a project in Project Lab.</li>
          </ol>
        </DocSection>

        <div className="not-prose">
          <Callout tone="info" title="Ready to continue?">
            <Link href="/docs/installation">Read the Installation Guide</Link> to install DevLaunch, or{" "}
            <Link href="/docs/learning-roadmaps">learn how roadmaps work</Link>.
          </Callout>
        </div>
      </div>

      <div className="not-prose mt-8">
        <Link href="/disciplines" className="inline-flex items-center gap-1.5 text-base font-medium text-brand-soft hover:text-indigo-200">
          Browse disciplines
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>

      <DocsPager path="/docs/getting-started" />
    </article>
  );
}
