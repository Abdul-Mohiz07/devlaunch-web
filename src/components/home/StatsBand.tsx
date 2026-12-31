import Link from "next/link";

import { Counter } from "@/components/motion/Counter";
import { linkAudit, learningStats } from "@/config/site";

const stats = [
  { value: learningStats.disciplines, label: "Technical disciplines", detail: "In six groups, from data to civil engineering" },
  { value: learningStats.modules, label: "Learning modules", detail: "Six levels in every discipline" },
  { value: learningStats.projects, label: "Projects", detail: "With milestones and a testing checklist" },
  { value: learningStats.questions, label: "Quiz questions", detail: "At least three per module" },
  { value: learningStats.exercises, label: "Practical exercises", detail: "With a stated way to check your answer" },
  { value: learningStats.resources, label: "Curated resources", detail: `${learningStats.lessonLinks.toLocaleString("en-US")} links placed inside lessons` },
] as const;

/** The confirmed learning-platform numbers, with the limits of what they prove. */
export function StatsBand() {
  return (
    <section id="numbers" aria-labelledby="numbers-title" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-8 sm:px-8">
      <h2 id="numbers-title" className="sr-only">
        DevLaunch learning content in numbers
      </h2>
      <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col bg-night p-6">
            <dd className="order-1 font-mono text-4xl font-semibold tracking-tight text-ink sm:text-[2.75rem]">
              <Counter value={stat.value} />
            </dd>
            <dt className="order-2 mt-2 text-base font-medium text-slate-200">{stat.label}</dt>
            <dd className="order-3 mt-1 text-sm leading-relaxed text-faint">{stat.detail}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-6 rounded-2xl border border-line bg-white/[0.015] p-6 text-sm leading-relaxed text-muted lg:grid-cols-3">
        <div>
          <h3 className="text-base font-semibold text-white">Two editions, stated plainly</h3>
          <p className="mt-2">
            {learningStats.fullEditionDisciplines} disciplines have the full-depth edition ({learningStats.fullEditionModules} modules):
            Data Science, DevOps, Networking and Web Development. The other {learningStats.compactEditionDisciplines} are a shorter compact
            edition ({learningStats.compactEditionModules} modules). Compact paths are useful as they are, but they are not as deep.
          </p>
        </div>
        <div>
          <h3 className="text-base font-semibold text-white">Written, not yet reviewed</h3>
          <p className="mt-2">
            All 45 paths are written and built into the app. Review by professional instructors and trials with real learners are
            still to come, and engineering paths are waiting for subject-expert review.
          </p>
        </div>
        <div>
          <h3 className="text-base font-semibold text-white">What the link check covers</h3>
          <p className="mt-2">
            A separate audit covers {linkAudit.unique} addresses: {linkAudit.openedAndRead} opened and read, {linkAudit.redirectedAndRead} redirected
            to a page that was opened and read, {linkAudit.unverified} not yet verified and {linkAudit.replaced} replaced after it broke.{" "}
            <Link href="/learning-content" className="text-brand-soft underline underline-offset-4 hover:text-indigo-200">
              Details
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
