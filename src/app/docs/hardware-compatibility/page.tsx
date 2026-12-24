import type { Metadata } from "next";
import Link from "next/link";

import { Callout, DocHeader, DocSection, DocsPager } from "@/components/docs/DocBlocks";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Hardware Compatibility",
  description:
    "Understand what DevLaunch hardware compatibility results mean, when a local tool fits your PC, when a lighter option helps and when cloud computing is the better start.",
  path: "/docs/hardware-compatibility",
});

export default function HardwareCompatibilityPage() {
  return (
    <article>
      <DocHeader
        eyebrow="Hardware Compatibility"
        title="Hardware compatibility, explained"
        lead="Not every tool fits every computer. DevLaunch checks compatibility so you can choose software that runs well on the PC you already own."
      />

      <div className="prose-doc mt-10 grid gap-10">
        <DocSection id="why-it-matters" title="Why hardware matters">
          <p>
            Software has real requirements: memory (RAM), processor speed, graphics (GPU), storage space and a
            64-bit version of Windows. A tool that runs smoothly on one laptop can be painfully slow, or fail to
            start, on another.
          </p>
          <p>
            Beginners often blame themselves when a heavy tool lags. Usually the tool simply needs more hardware
            than the computer has. DevLaunch evaluates each recommended tool against your hardware so you know
            before you download gigabytes of software.
          </p>
        </DocSection>

        <DocSection id="compatibility-labels" title="What compatibility results mean">
          <p>
            DevLaunch checks whether your computer can reasonably run a tool. In practice, a result falls into one
            of three groups. The app explains the outcome next to the tool in beginner-friendly words.
          </p>
          <ul>
            <li>
              <strong>Fits your PC.</strong> Your hardware meets the practical needs of the tool. It is a good
              choice to install and learn with now.
            </li>
            <li>
              <strong>Runs with limits.</strong> The tool can run on your PC but may be slow, limited in features or
              need smaller settings, less data or fewer applications open at the same time.
            </li>
            <li>
              <strong>A lighter or cloud option is better.</strong> The tool needs more memory, a GPU or a newer
              processor than your PC has. DevLaunch points to a lighter tool or a cloud alternative instead of
              pushing you into a frustrating setup.
            </li>
          </ul>
          <div className="not-prose mt-4">
            <Callout tone="info" title="The result is guidance, not a guarantee">
              Compatibility results are an estimate based on your hardware and the tool&apos;s needs. Other factors
              such as free disk space, open programs and driver versions also matter.
            </Callout>
          </div>
        </DocSection>

        <DocSection id="local-vs-cloud" title="Local vs cloud computing">
          <p>
            <strong>Local</strong> means the software runs on your own computer. It works offline, uses no
            recurring service fee and gives you full control. It also depends on your hardware.
          </p>
          <p>
            <strong>Cloud</strong> means the heavy work runs on computers in a data centre, and you use the result
            through a web browser. A cloud option can be a great start when your PC has limited RAM or no dedicated
            GPU. It needs a stable internet connection and is provided under the cloud service&apos;s own terms.
          </p>
          <p>
            DevLaunch does not pretend a cloud tool is local. When a tool is better used through a cloud option,
            the recommendation explains why.
          </p>
        </DocSection>

        <DocSection id="ram-and-gpu" title="Why some software needs more RAM or a GPU">
          <ul>
            <li>
              <strong>RAM</strong> holds the data and programs in use right now. Large datasets, virtual machines,
              containers and 3D scenes need much more memory than a browser or a text editor.
            </li>
            <li>
              <strong>GPU</strong> is a graphics processor. It speeds up machine learning training, 3D rendering,
              video work and game engines. Without one, these jobs can still run on the processor, but far slower.
            </li>
            <li>
              <strong>CPU</strong> matters for compilation, simulation and heavy calculations. Newer processors also
              include instructions that some tools rely on.
            </li>
            <li>
              <strong>Storage</strong> matters too. Some tools ship large installers and datasets that take tens of
              gigabytes of disk space.
            </li>
          </ul>
        </DocSection>

        <DocSection id="low-spec-pc" title="Using DevLaunch with 8 GB RAM">
          <p>8 GB of RAM is enough for many beginner paths. To get the best experience:</p>
          <ul>
            <li>Start with lighter tools that DevLaunch marks as fitting your PC.</li>
            <li>Close extra browser tabs and applications while you work.</li>
            <li>For machine learning and heavy data work, use a cloud notebook instead of local training.</li>
            <li>Check the compatibility result for each tool before you install it.</li>
          </ul>
          <p>
            As your skills grow you can decide whether your next step needs new hardware. DevLaunch helps you
            understand the reason behind that decision instead of guessing.
          </p>
        </DocSection>

        <div className="not-prose">
          <Callout tone="tip" title="Check before you install">
            Open <strong>Toolkits</strong> in DevLaunch, pick a tool and read its compatibility result. Use{" "}
            <Link href="/docs/getting-started#tool-recommendations">tool recommendations</Link> to see how the
            score works.
          </Callout>
        </div>
      </div>

      <DocsPager path="/docs/hardware-compatibility" />
    </article>
  );
}
