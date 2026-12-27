"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Download,
  Info,
  Loader2,
  RefreshCw,
} from "lucide-react";

import { CopyButton } from "@/components/ui/CopyButton";
import { repoLinks, type SigningStatus } from "@/config/site";
import type { ReleaseFeed, ReleaseInfo } from "@/lib/release-types";
import { formatDate } from "@/lib/utils";

type DownloadPanelProps = {
  initialFeed: ReleaseFeed;
  signing: SigningStatus;
};

function signingLabel(status: SigningStatus): string {
  if (status === "signed") return "The installer is digitally signed.";
  if (status === "unsigned") return "The installer is not digitally signed.";
  return "Digital signing status has not been confirmed for this release.";
}

function MetaRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-b border-line/70 py-3 last:border-b-0 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
      <dt className="shrink-0 text-xs uppercase tracking-[0.12em] text-faint">{label}</dt>
      <dd className="min-w-0 text-sm text-slate-200 sm:text-right">{children}</dd>
    </div>
  );
}

function InstallerCta({
  release,
  downloadState,
  onDownload,
}: {
  release: ReleaseInfo;
  downloadState: "idle" | "started";
  onDownload: () => void;
}) {
  const installer = release.installer;
  const isStable = release.stage === "stable";

  if (!installer) {
    return (
      <div>
        <button type="button" className="btn btn-disabled h-13 w-full px-6 text-[0.95rem] sm:w-auto" disabled>
          <Download aria-hidden="true" className="h-[18px] w-[18px]" />
          No installer asset in this release
        </button>
        <p className="mt-3 text-xs text-muted">
          Release v{release.version} is published without a Windows installer file. Check the release page for details.
        </p>
      </div>
    );
  }

  return (
    <div>
      <a
        href={installer.url}
        onClick={onDownload}
        className="btn btn-primary h-13 w-full px-7 text-[0.98rem] sm:w-auto"
      >
        <Download aria-hidden="true" className="h-[18px] w-[18px]" />
        {isStable ? `Download DevLaunch v${release.version}` : `Download release candidate v${release.version}`}
      </a>
      <p className="mt-3 text-sm text-muted">
        Windows 10/11 · 64-bit · {installer.sizeLabel}
      </p>

      <div role="status" aria-live="polite">
        {downloadState === "started" ? (
          <div className="mt-4 flex flex-col gap-2 rounded-xl border border-mint/25 bg-mint/[0.07] p-3.5 text-sm text-slate-200 sm:flex-row sm:items-center sm:justify-between">
            <span className="flex items-start gap-2">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
              <span>
                Your download should start now. Check your browser downloads for{" "}
                <span className="font-mono text-xs text-white">{installer.name}</span>.
              </span>
            </span>
            <a
              href={installer.url}
              className="shrink-0 text-xs font-medium text-brand-soft underline underline-offset-4 hover:text-indigo-200"
            >
              Direct link
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function DownloadPanel({ initialFeed, signing }: DownloadPanelProps) {
  const [feed, setFeed] = useState<ReleaseFeed>(initialFeed);
  const [downloadState, setDownloadState] = useState<"idle" | "started">("idle");
  const [retrying, setRetrying] = useState(false);
  const [retryMessage, setRetryMessage] = useState<string | null>(null);

  const retry = async () => {
    setRetrying(true);
    setRetryMessage(null);
    try {
      const response = await fetch("/api/release", { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = (await response.json()) as ReleaseFeed;
      setFeed(data);
      if (data.status === "error") setRetryMessage(data.message);
    } catch {
      setRetryMessage("The release service could not be reached. Check your connection and try again.");
    } finally {
      setRetrying(false);
    }
  };

  // ------------------------------------------------------------------
  // Unconfigured: honest pre-release state, no fake download link
  // ------------------------------------------------------------------
  if (feed.status === "unconfigured") {
    return (
      <div className="panel relative overflow-hidden p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip border-amber/30 bg-amber/10 text-amber-100">
            <AlertTriangle aria-hidden="true" className="h-3.5 w-3.5" />
            No public installer yet
          </span>
        </div>
        <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          The first public installer is not released yet.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-[0.95rem]">
          This website is not connected to a release feed, so there is no installer link to show. No download
          link appears until a real installer exists.
        </p>
        {feed.reason === "invalid" ? (
          <p className="mt-4 flex items-start gap-2 text-xs text-amber-200/90">
            <Info aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            The release repository setting on this deployment is not valid. It must use the form OWNER/REPOSITORY.
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={repoLinks.releases}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary h-11 px-5 text-sm"
          >
            GitHub Releases
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
          <Link href="/docs/installation" className="btn btn-ghost h-11 px-4 text-sm">
            Read the installation guide
          </Link>
        </div>
      </div>
    );
  }

  if (feed.status === "error") {
    return (
      <div className="panel border-rose/25 p-6 sm:p-8" role="alert">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose/30 bg-rose/10 text-rose">
            <AlertTriangle aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-xl font-semibold text-ink">Could not load release information</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              {retryMessage ?? feed.message} No release details are shown when the release service cannot be
              reached, because this website never shows guessed version or download data.
            </p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" onClick={retry} disabled={retrying} className="btn btn-primary h-11 px-5 text-sm disabled:opacity-70">
            {retrying ? (
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw aria-hidden="true" className="h-4 w-4" />
            )}
            {retrying ? "Checking releases…" : "Retry"}
          </button>
          <Link href="/docs/installation" className="btn btn-ghost h-11 px-4 text-sm">
            Read the installation guide
          </Link>
        </div>
        <p role="status" aria-live="polite" className="sr-only">
          {retrying ? "Checking releases" : retryMessage ?? ""}
        </p>
      </div>
    );
  }

  // ------------------------------------------------------------------
  // GitHub feed is connected
  // ------------------------------------------------------------------
  const { featured, latestStable, latestPrerelease } = feed;
  const isStable = featured?.stage === "stable";

  return (
    <div className="panel relative overflow-hidden p-6 sm:p-8">
            <div className="relative">
        <div className="flex flex-wrap items-center gap-2">
          {featured ? (
            <span
              className={`chip ${
                isStable
                  ? "border-mint/30 bg-mint/10 text-emerald-100"
                  : "border-amber/30 bg-amber/10 text-amber-100"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${isStable ? "bg-mint" : "bg-amber"} anim-pulse-dot`} />
              {isStable ? "Stable release" : "Release candidate"}
            </span>
          ) : (
            <span className="chip border-amber/30 bg-amber/10 text-amber-100">Coming soon</span>
          )}
          {feed.channel === "prerelease" ? <span className="chip">Pre-release channel</span> : null}
        </div>

        {featured ? (
          <>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {isStable ? `DevLaunch v${featured.version}` : `DevLaunch v${featured.version} release candidate`}
            </h2>
            {!isStable ? (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-amber-100/90">
                This is a pre-release build. It may contain bugs and it is not the final stable release.
              </p>
            ) : null}

            <div className="mt-6">
              <InstallerCta
                release={featured}
                downloadState={downloadState}
                onDownload={() => setDownloadState("started")}
              />
            </div>

            <dl className="mt-7 grid gap-x-8 rounded-xl border border-line bg-night/40 p-4 sm:grid-cols-2">
              <MetaRow label="Version">v{featured.version}</MetaRow>
              <MetaRow label="Released">{formatDate(featured.publishedAt)}</MetaRow>
              <MetaRow label="Installer">
                {featured.installer ? (
                  <span className="font-mono text-xs">{featured.installer.name}</span>
                ) : (
                  "Not included in this release"
                )}
              </MetaRow>
              <MetaRow label="Platform">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu aria-hidden="true" className="h-3.5 w-3.5 text-sky" />
                  Windows 10/11 · 64-bit
                </span>
              </MetaRow>
              <MetaRow label="SHA-256">
                {featured.installer?.sha256 ? (
                  <span className="flex flex-wrap items-center justify-end gap-2">
                    <code className="break-all font-mono text-[11px] text-slate-200">{featured.installer.sha256}</code>
                    <CopyButton value={featured.installer.sha256} subject="SHA-256 checksum" />
                  </span>
                ) : (
                  <span className="text-muted">Not published for this release</span>
                )}
              </MetaRow>
            </dl>

            <p className="mt-4 flex items-start gap-2 text-xs text-faint">
              <Info aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {signingLabel(signing)} A SHA-256 checksum confirms the file matches the published hash; only a
              digital signature confirms the publisher.{" "}
              <Link href="/security" className="text-brand-soft underline underline-offset-4 hover:text-indigo-200">
                Security details
              </Link>
            </p>

            {featured.htmlUrl ? (
              <a
                href={featured.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-soft hover:text-indigo-200"
              >
                View this release on GitHub
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </>
        ) : (
          <>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              The first public installer is not released yet.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-[0.95rem]">
              The Windows installer is still being validated on real Windows machines, so no installer is
              published. Test builds are never offered here. This page reads the public GitHub Releases of the
              DevLaunch repository: when a stable release with a Windows installer is published, the download
              button appears here automatically, together with its size and SHA-256 checksum.
              {latestPrerelease
                ? ` A pre-release build exists: v${latestPrerelease.version} (release candidate). It is not the stable release.`
                : ""}
            </p>
            <div className="mt-6">
              <button type="button" className="btn btn-disabled h-13 w-full px-7 text-[0.95rem] sm:w-auto" disabled>
                <Download aria-hidden="true" className="h-[18px] w-[18px]" />
                Installer not yet released
              </button>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={repoLinks.releases}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary h-11 px-5 text-sm"
              >
                See GitHub Releases
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href={repoLinks.desktop}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost h-11 px-4 text-sm"
              >
                Follow development on GitHub
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-xs text-faint">
              On GitHub, choose Watch, then Custom, then Releases to be notified when the installer is published.
              {latestStable ? "" : " This page never labels a release candidate as stable."}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
