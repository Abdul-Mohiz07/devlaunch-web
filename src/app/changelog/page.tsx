import type { Metadata } from "next";
import { AlertTriangle, ArrowUpRight, Info } from "lucide-react";

import { ChangelogTimeline, type TimelineEntry } from "@/components/changelog/ChangelogTimeline";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { SectionHeading } from "@/components/site/SectionHeading";
import { fallbackReleases } from "@/data/changelog";
import { getReleaseFeed } from "@/lib/releases";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: "Changelog",
  description:
    "DevLaunch version history: release candidates, earlier versions and the planned stable release. Release notes are read from published GitHub Releases when connected.",
  path: "/changelog",
});

export default async function ChangelogPage() {
  const feed = await getReleaseFeed();
  const live = feed.status === "ok" && feed.all.length > 0;

  let entries: TimelineEntry[];
  if (feed.status === "ok" && live) {
    entries = [...feed.all]
      .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""))
      .map((release) => ({
        version: release.version,
        stage: release.stage,
        dateLabel: release.publishedAt ? formatDate(release.publishedAt) : "Date not published",
        title: release.title,
        notes: release.notes
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter(Boolean),
        installer: release.installer
          ? { name: release.installer.name, sizeLabel: release.installer.sizeLabel }
          : null,
        link: release.htmlUrl || null,
        verified: true,
      }));
  } else {
    entries = fallbackReleases.map((release) => ({
      version: release.version,
      stage: release.stage,
      dateLabel: release.dateLabel,
      title: release.title,
      notes: release.notes,
      installer: release.installer ?? null,
      link: null,
      verified: release.verified,
    }));
  }

  return (
    <>
      <section className="relative overflow-x-clip pb-12 pt-32 sm:pt-36">
        <AmbientBackground variant="hero" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Changelog"
            title="Version history."
            description="Every published DevLaunch version in one place. Newest first. Release notes come from GitHub Releases when a release channel is connected."
            gradientFrom={1}
          />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 sm:px-8">
        {feed.status === "error" ? (
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-rose/25 bg-rose/[0.06] p-4 text-sm text-slate-200" role="alert">
            <AlertTriangle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-rose" />
            <p>
              Live release notes could not be loaded from GitHub: {feed.message} The confirmed baseline history is
              shown below.
            </p>
          </div>
        ) : live && feed.status === "ok" ? (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-mint/25 bg-mint/[0.05] px-4 py-3 text-sm text-slate-200">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-mint anim-pulse-dot" />
              Synced from GitHub Releases · {feed.repository}
            </span>
            <a
              href={`https://github.com/${feed.repository}/releases`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-brand-soft hover:text-indigo-200"
            >
              Open releases
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : (
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-line bg-white/[0.02] p-4 text-sm leading-relaxed text-muted">
            <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
            <p>
              Live release notes are not connected yet. The history below is limited to confirmed facts: v0.9.0 is
              the latest reported release candidate and v1.0.0 is planned. Detailed notes for earlier versions
              (v0.4.0 to v0.8.0) will be published after they are verified against the desktop changelog. When a
              GitHub Releases feed is connected, its notes replace this list automatically.
            </p>
          </div>
        )}

        <ChangelogTimeline entries={entries} />

        <p className="mt-8 text-xs leading-relaxed text-faint">
          Release stages are labelled clearly: a release candidate is never shown as stable. The stable download on
          the download page only points to a release that GitHub marks as a full release.
        </p>
      </section>
    </>
  );
}
