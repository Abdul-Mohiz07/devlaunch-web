import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { AmbientBackground } from "@/components/site/AmbientBackground";
import { SectionHeading } from "@/components/site/SectionHeading";
import { learningStats, linkAudit, repoLinks } from "@/config/site";
import { disciplineGroups, disciplines } from "@/data/disciplines";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How the learning content is built and checked",
  description:
    "What the 45 DevLaunch learning paths contain, the difference between the full-depth and compact editions, how the resource links were checked and what has not been reviewed yet.",
  path: "/learning-content",
});

const nf = new Intl.NumberFormat("en-US");

export default function LearningContentPage() {
  const rows = disciplineGroups.map((group) => {
    const items = disciplines.filter((discipline) => discipline.group === group);
    return {
      group,
      disciplines: items.length,
      modules: items.reduce((sum, item) => sum + item.modules, 0),
      projects: items.reduce((sum, item) => sum + item.projects, 0),
      questions: items.reduce((sum, item) => sum + item.questions, 0),
      exercises: items.reduce((sum, item) => sum + item.exercises, 0),
    };
  });

  return (
    <>
      <section className="relative overflow-x-clip pb-10 pt-32 sm:pt-36">
        <AmbientBackground variant="hero" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Learning content"
            title="What is written, and what is checked."
            description="DevLaunch makes specific numbers public. This page says exactly what they count, and what has not happened yet."
            gradientFrom={4}
          />
        </div>
      </section>

      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-14 px-5 pb-24 sm:px-8 [&>*]:min-w-0">
        <section aria-labelledby="counts">
          <h2 id="counts" className="text-2xl font-semibold tracking-tight text-ink">
            What the paths contain
          </h2>
          <p className="mt-3 max-w-[70ch] text-base leading-relaxed text-muted">
            All {learningStats.disciplines} disciplines are written and built into the desktop app, each with six levels. The totals are{" "}
            {nf.format(learningStats.modules)} modules, {learningStats.projects} projects, {nf.format(learningStats.questions)} quiz questions and{" "}
            {nf.format(learningStats.exercises)} practical exercises. They come from the app&apos;s own catalogue, not from estimates.
          </p>
          <div
            className="mt-6 overflow-x-auto rounded-xl border border-line"
            tabIndex={0}
            role="region"
            aria-label="Learning content by discipline group (scrolls sideways on small screens)"
          >
            <table className="w-full min-w-[620px] text-left text-sm">
              <caption className="sr-only">Learning content by discipline group</caption>
              <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.1em] text-faint">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Group</th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">Disciplines</th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">Modules</th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">Projects</th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">Questions</th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">Exercises</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((row) => (
                  <tr key={row.group}>
                    <th scope="row" className="px-4 py-3 font-medium text-slate-200">{row.group}</th>
                    <td className="px-4 py-3 text-right font-mono text-slate-300">{row.disciplines}</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-300">{row.modules}</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-300">{row.projects}</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-300">{nf.format(row.questions)}</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-300">{nf.format(row.exercises)}</td>
                  </tr>
                ))}
                <tr className="bg-white/[0.03] font-semibold text-white">
                  <th scope="row" className="px-4 py-3">Total</th>
                  <td className="px-4 py-3 text-right font-mono">{learningStats.disciplines}</td>
                  <td className="px-4 py-3 text-right font-mono">{learningStats.modules}</td>
                  <td className="px-4 py-3 text-right font-mono">{learningStats.projects}</td>
                  <td className="px-4 py-3 text-right font-mono">{nf.format(learningStats.questions)}</td>
                  <td className="px-4 py-3 text-right font-mono">{nf.format(learningStats.exercises)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="editions">
          <h2 id="editions" className="text-2xl font-semibold tracking-tight text-ink">
            Two editions, not one depth
          </h2>
          <p className="mt-3 max-w-[70ch] text-base leading-relaxed text-muted">
            The <strong className="text-slate-200">full-depth edition</strong> covers four disciplines: Data Science (27 modules), DevOps,
            Networking and Web Development (25 each), {learningStats.fullEditionModules} modules together. It has longer lessons, more questions and
            more projects. The <strong className="text-slate-200">compact edition</strong> covers the other {learningStats.compactEditionDisciplines} disciplines
            with {learningStats.compactEditionModules} modules: shorter lessons, exercises, three or more questions per module, projects and resources. The
            compact edition is a shorter format, not a claim that every discipline has the same depth. The app tells learners which edition they are
            reading.
          </p>
          <p className="mt-3 max-w-[70ch] text-base leading-relaxed text-muted">
            The {learningStats.projects} projects include 11 for Data Science; the other 44 disciplines have 228.
          </p>
        </section>

        <section aria-labelledby="review">
          <h2 id="review" className="text-2xl font-semibold tracking-tight text-ink">
            What has not been reviewed yet
          </h2>
          <ul className="mt-4 grid max-w-[70ch] gap-2.5 text-base leading-relaxed text-muted">
            <li className="flex gap-2.5"><span aria-hidden="true" className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-brand-soft" />No professional instructor has reviewed the material yet.</li>
            <li className="flex gap-2.5"><span aria-hidden="true" className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-brand-soft" />No group of real learners has worked through a path yet. Every path is marked as awaiting a learner trial or awaiting human review inside the app.</li>
            <li className="flex gap-2.5"><span aria-hidden="true" className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-brand-soft" />Engineering paths, where a mistake can matter in the real world, wait for subject-expert review.</li>
          </ul>
        </section>

        <section aria-labelledby="links">
          <h2 id="links" className="text-2xl font-semibold tracking-tight text-ink">
            How the resource links were checked
          </h2>
          <p className="mt-3 max-w-[70ch] text-base leading-relaxed text-muted">
            The resource library holds {learningStats.resources} different addresses, used {nf.format(learningStats.lessonLinks)} times as links inside lessons.
            A separate audit looked at {linkAudit.unique} unique addresses across the whole app. For each one, a person or agent opened the page and read
            it. A page that merely answered a request was not counted as verified.
          </p>
          <dl className="mt-5 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
            {[
              [linkAudit.openedAndRead, "opened and read at the address"],
              [linkAudit.redirectedAndRead, "redirected, and the destination was opened and read"],
              [linkAudit.unverified, "still unverified"],
              [linkAudit.replaced, "broken, replaced by an alternative"],
            ].map(([value, label]) => (
              <div key={String(label)} className="bg-night p-4">
                <dd className="font-mono text-2xl font-semibold text-ink">{value}</dd>
                <dt className="mt-1 text-sm leading-relaxed text-muted">{label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-[70ch] text-base leading-relaxed text-muted">
            This does not mean every lesson link has been verified one by one, and it says nothing about the quality of the courses behind them.
            Links can also change after they were checked.
          </p>
        </section>

        <p className="text-base leading-relaxed text-muted">
          The source of every number is the public repository.{" "}
          <a href={repoLinks.desktop} target="_blank" rel="noopener noreferrer" className="text-brand-soft underline underline-offset-4 hover:text-indigo-200">
            Open it on GitHub
          </a>
          .
        </p>

        <div>
          <Link href="/disciplines" className="btn btn-secondary h-11 px-5 text-sm">
            Browse all 45 disciplines
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
