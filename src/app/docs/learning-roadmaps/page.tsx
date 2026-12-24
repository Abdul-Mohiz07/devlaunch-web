import type { Metadata } from "next";
import Link from "next/link";

import { Callout, DocHeader, DocSection, DocsPager } from "@/components/docs/DocBlocks";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Learning Roadmaps",
  description:
    "How DevLaunch learning roadmaps work: selecting a discipline, understanding stages, tracking milestones and progress, and reading your skill gaps.",
  path: "/docs/learning-roadmaps",
});

export default function LearningRoadmapsPage() {
  return (
    <article>
      <DocHeader
        eyebrow="Learning Roadmaps"
        title="Follow a roadmap instead of a pile of tabs"
        lead="Learning Roadmaps turn a big subject into ordered stages. You always know what to learn now and what comes next."
      />

      <div className="prose-doc mt-10 grid gap-10">
        <DocSection id="selecting-a-discipline" title="Selecting a discipline">
          <p>
            Roadmaps are tied to the discipline you choose. Open <strong>Field Explorer</strong> or{" "}
            <strong>Career Switcher</strong>, select your field, and then open <strong>Learning Roadmaps</strong>.
          </p>
          <p>
            You need one active discipline to get a focused roadmap. You can still change your path later; your
            saved paths are available under <strong>My Career Paths</strong>.
          </p>
        </DocSection>

        <DocSection id="understanding-stages" title="Understanding stages">
          <p>
            Each roadmap is split into stages. A stage groups the topics you should learn together before moving on.
            Early stages cover the foundations of the field. Later stages move toward applied skills and the kind of
            work you will do on real projects.
          </p>
          <p>Work through stages in order when you are new to the field. When you already know a topic, you can move ahead faster.</p>
          <div className="not-prose mt-4">
            <Callout tone="tip" title="One stage at a time">
              A stage is a guide for a few weeks of learning, not a race. It is normal to repeat an exercise or
              review a topic before you mark it as done.
            </Callout>
          </div>
        </DocSection>

        <DocSection id="tracking-milestones" title="Tracking milestones and progress">
          <p>
            DevLaunch tracks your learning progress as you work through the topics and milestones of your roadmap.
            Progress is stored locally in the SQLite database on your PC.
          </p>
          <ul>
            <li>Open the roadmap and check the current stage before each study session.</li>
            <li>Mark topics and milestones as you complete them.</li>
            <li>Use the progress view to see how much of the roadmap is done.</li>
            <li>Finish a stage before you move to the next one, unless you already know the material.</li>
          </ul>
          <p>
            Your progress also appears in the Overview section, so a quick look shows where you are.
          </p>
        </DocSection>

        <DocSection id="skill-gaps" title="Understanding skill gaps">
          <p>
            Skill gap analysis compares what you have completed with what your target path expects. Instead of
            guessing what to learn next, you get a list of gaps and the next area to focus on.
          </p>
          <ul>
            <li>Review your gaps at the end of each stage.</li>
            <li>Use the Knowledge Center to find resources for the topic you are missing.</li>
            <li>Ask the AI Assistant to explain a concept in simpler words.</li>
            <li>Close a gap with practice: complete a Project Lab project that uses that skill.</li>
          </ul>
        </DocSection>

        <DocSection id="resources-and-projects" title="Resources and projects">
          <p>
            A roadmap tells you what to learn, the <strong>Knowledge Center</strong> helps you find resources and
            official documentation, and <strong>Project Lab</strong> turns the knowledge into practical projects
            you can show.
          </p>
          <p>
            The <strong>AI Assistant</strong> is optional. It needs an AI provider API key that you configure, but
            it can help when a topic is not clicking. Use it to ask questions, not to skip the practice.
          </p>
        </DocSection>

        <div className="not-prose">
          <Callout tone="info" title="Continue reading">
            <Link href="/docs/troubleshooting">Troubleshooting</Link> covers common problems.{" "}
            <Link href="/how-it-works">How It Works</Link> shows how the four stages fit together.
          </Callout>
        </div>
      </div>

      <DocsPager path="/docs/learning-roadmaps" />
    </article>
  );
}
