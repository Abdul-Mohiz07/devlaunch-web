import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { howSteps } from "@/data/journey";

/** The eight steps of using DevLaunch, each tied to the part of the app that does it. */
export function HowSteps() {
  return (
    <section id="how-it-works" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading
        eyebrow="How it works"
        title="Eight steps from “where do I start?” to a finished project."
        description="You can follow them in order, or jump in where you already are."
        gradientFrom={3}
      />
      <Reveal className="mt-14">
        <ol className="grid gap-x-12 md:grid-cols-2">
          {howSteps.map((step, index) => (
            <li key={step.title} className="flex gap-5 border-t border-line py-6">
              <span className="font-mono text-2xl font-semibold text-brand-soft/80">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-base font-semibold text-white">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                <p className="mt-2 text-xs text-faint">In the app: {step.where}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
