import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

import { Callout, DocsPager } from "@/components/docs/DocBlocks";
import { appSections, siteConfig } from "@/config/site";
import { docsNav } from "@/data/docs-nav";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Documentation",
  description:
    "DevLaunch documentation: getting started, installation, hardware compatibility, learning roadmaps and troubleshooting for the Windows desktop app.",
  path: "/docs",
});

export default function DocsIndexPage() {
  const guides = docsNav.filter((item) => item.href !== "/docs");

  return (
    <article>
      <header>
        <p className="eyebrow">Documentation</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-[2.5rem] sm:leading-[1.1]">
          DevLaunch documentation
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Everything you need to install DevLaunch, choose a technical discipline, read a hardware compatibility
          result and fix common problems. Written for beginners.
        </p>
      </header>

      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        {guides.map((guide, index) => (
          <Link
            key={guide.href}
            href={guide.href}
            className="panel group flex h-full flex-col p-5 transition-colors duration-300 hover:border-brand/35 hover:bg-brand/[0.04]"
          >
            <span className="font-mono text-[11px] text-faint">{String(index + 1).padStart(2, "0")}</span>
            <span className="mt-2 flex items-center justify-between gap-2 text-base font-semibold text-white">
              {guide.label}
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-faint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-brand-soft"
              />
            </span>
            <span className="mt-1.5 text-sm leading-relaxed text-muted">{guide.description}</span>
          </Link>
        ))}
      </div>

      <div className="prose-doc mt-12 grid gap-6">
        <Callout tone="info" title="What is DevLaunch?">
          DevLaunch is a Windows-first IT and engineering career launch platform. Its slogan is{" "}
          <strong>{siteConfig.slogan}</strong>. It helps beginners and students enter technical fields without
          getting overwhelmed by software installations, hardware requirements, learning resources and career
          roadmaps.
        </Callout>

        <p>
          The desktop app has {siteConfig.counts.sections} sections: {appSections.slice(0, -1).join(", ")} and{" "}
          {appSections[appSections.length - 1]}. It supports about {siteConfig.counts.disciplines} technical
          disciplines and runs on {siteConfig.platformLong}.
        </p>
      </div>

      <div className="mt-10">
        <Link href="/download" className="btn btn-primary h-11 px-5 text-sm">
          <Download aria-hidden="true" className="h-4 w-4" />
          Check the download status
        </Link>
      </div>

      <DocsPager path="/docs" />
    </article>
  );
}
