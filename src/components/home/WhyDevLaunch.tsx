import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

const reasons = [
  {
    title: "45 disciplines in one platform",
    text: "Compare fields, learn one and switch later without moving to another service.",
  },
  {
    title: "From career to software",
    text: "The field you choose decides the toolkit, the learning path and the projects you see.",
  },
  {
    title: "Tool advice that knows your PC",
    text: "Recommendations carry a hardware check, so you find out before downloading that a tool will struggle.",
  },
  {
    title: "Guided installation and checks",
    text: "See the command, approve it, then watch the queue. Environment Doctor looks for what is missing.",
  },
  {
    title: "Structured learning paths",
    text: "Six levels per discipline, with exercises, quizzes and a placement check.",
  },
  {
    title: "Projects, not only lessons",
    text: "239 projects with milestones and a testing checklist, linked to your own repository.",
  },
  {
    title: "Progress stays on your PC",
    text: "Your progress, notes and settings are saved in a local database, with backup and restore.",
  },
  {
    title: "A desktop app that stays",
    text: "It is a Windows application with its own window, not a browser tab you can lose.",
  },
] as const;

/** Why one connected app is useful, stated without claims about other platforms. */
export function WhyDevLaunch() {
  return (
    <section id="why" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="Why DevLaunch"
            title="Learning in tech breaks when the steps live in different places."
            description="Choosing a field, setting up a computer, learning and building usually happen in separate tools, and the gaps between them are where beginners give up. DevLaunch keeps them in one app."
            gradientFrom={3}
          />
        </div>
        <Reveal>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {reasons.map((reason) => (
              <li key={reason.title} className="border-t border-line py-5">
                <h3 className="text-base font-semibold text-white">{reason.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{reason.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
