import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, FileText, ShieldCheck, Terminal } from "lucide-react";

import { DownloadPanel } from "@/components/download/DownloadPanel";
import { Reveal } from "@/components/motion/Reveal";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CopyButton } from "@/components/ui/CopyButton";
import { getSigningStatus, siteConfig } from "@/config/site";
import { getReleaseFeed } from "@/lib/releases";
import { pageMetadata } from "@/lib/seo";
import { cleanMarkdown, isMarkdownTableRule } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: "Download DevLaunch",
  description:
    "Download DevLaunch for Windows 10/11 (64-bit). Check the current release status, installer size, SHA-256 checksum, system requirements and installation steps.",
  path: "/download",
});

function ReleaseNotes({ notes }: { notes: string }) {
  const lines = notes
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !isMarkdownTableRule(line))
    .map((line) => cleanMarkdown(line))
    .filter(Boolean);
  if (lines.length === 0) {
    return <p className="text-base text-muted">This release does not include written release notes.</p>;
  }
  return (
    <div className="grid gap-2 text-base leading-relaxed text-slate-300">
      {lines.map((line, index) => {
        const isBullet = /^[-*]\s+/.test(line);
        const text = cleanMarkdown(line.replace(/^[-*]\s+/, ""));
        return isBullet ? (
          <p key={index} className="flex items-start gap-2.5">
            <span aria-hidden="true" className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-brand-soft" />
            <span>{text}</span>
          </p>
        ) : (
          <p key={index} className="font-medium text-slate-200">
            {text}
          </p>
        );
      })}
    </div>
  );
}

function smartScreenGuidance(signing: ReturnType<typeof getSigningStatus>): string {
  if (signing === "signed") {
    return "This installer is digitally signed. Windows SmartScreen should recognise the publisher. If you still see a warning, confirm the file name and SHA-256 checksum before you continue.";
  }
  if (signing === "unsigned") {
    return "This installer is not digitally signed, so Windows SmartScreen may show “Windows protected your PC”. Choose More info → Run anyway only if you downloaded the file from this official page and its SHA-256 checksum matches the published value.";
  }
  return "Digital signing status has not been confirmed for this release yet. If Windows SmartScreen shows a warning, continue only if you downloaded the file from this official page and its SHA-256 checksum matches the published value.";
}

export default async function DownloadPage() {
  const feed = await getReleaseFeed();
  const signing = getSigningStatus();
  const installerFileName =
    feed.status === "ok" && feed.featured?.installer ? feed.featured.installer.name : "DevLaunch-Setup-<version>.exe";
  const hashCommand = `Get-FileHash .\\${installerFileName} -Algorithm SHA256`;

  return (
    <>
      <section className="relative overflow-x-clip pb-10 pt-32 sm:pt-36">
        <AmbientBackground variant="hero" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Download"
            title="Download DevLaunch"
            description={`The ${siteConfig.platformLong} desktop app that helps you discover a technical field, set up the right tools and start building.`}
            gradientFrom={1}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8" aria-label="Release and download">
        <DownloadPanel initialFeed={feed} signing={signing} />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          {/* Left column */}
          <div className="flex min-w-0 flex-col gap-8">
            <Reveal>
              <div className="panel p-6 sm:p-7">
                <h2 className="flex items-center gap-2.5 text-xl font-semibold text-ink">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand-soft">
                    <FileText aria-hidden="true" className="h-4 w-4" />
                  </span>
                  Installation steps
                </h2>
                <ol className="mt-5 grid gap-4">
                  {[
                    {
                      title: "Download the installer.",
                      body: "Use the button above when an installer is published. The file is named DevLaunch-Setup-<version>.exe.",
                    },
                    {
                      title: "Run the installer.",
                      body: "Double-click the downloaded file and follow the on-screen steps of the Windows installer.",
                    },
                    {
                      title: "Handle Windows SmartScreen if it appears.",
                      body: smartScreenGuidance(signing),
                    },
                    {
                      title: "Launch DevLaunch.",
                      body: "Use the DevLaunch shortcut created by the installer. The app opens in its own desktop window.",
                    },
                    {
                      title: "Choose a discipline and start exploring.",
                      body: "Open Field Explorer, pick a field and review your first recommendations. The Getting Started guide walks you through it.",
                    },
                  ].map((step, index) => (
                    <li key={step.title} className="flex gap-3.5">
                      <span className="mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-line bg-white/[0.03] font-mono text-xs text-brand-soft">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-base font-medium text-slate-100">{step.title}</p>
                        <p className="mt-1 text-base leading-relaxed text-muted">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/docs/installation"
                  className="mt-6 inline-flex items-center gap-1.5 text-base font-medium text-brand-soft hover:text-indigo-200"
                >
                  Full installation guide
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal>
              <div className="panel p-6 sm:p-7">
                <h2 className="flex items-center gap-2.5 text-xl font-semibold text-ink">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky/25 bg-sky/10 text-sky">
                    <Terminal aria-hidden="true" className="h-4 w-4" />
                  </span>
                  Verify the installer with SHA-256
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  A SHA-256 checksum is a fingerprint of the file. Compare the hash of your downloaded
                  installer with the checksum shown above or on the GitHub Release page.
                </p>
                <div className="mt-4 min-w-0 max-w-full overflow-hidden rounded-xl border border-line bg-night/70">
                  <div className="flex items-center justify-between gap-2 border-b border-line px-3.5 py-2">
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-faint">
                      Windows PowerShell
                    </span>
                    <CopyButton value={hashCommand} label="Copy command" subject="PowerShell command" />
                  </div>
                  <pre
                    tabIndex={0}
                    role="region"
                    aria-label="PowerShell command to check the installer hash"
                    className="max-w-full overflow-x-auto px-4 py-3.5 font-mono text-[0.875rem] leading-relaxed text-sky-100"
                  >
                    <code>{hashCommand}</code>
                  </pre>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-faint">
                  Open PowerShell in the folder that contains the installer, or replace the file name with the
                  full path of your downloaded file. The output must match the published checksum exactly.
                  Replace the version in the file name with the installer you downloaded.
                </p>
                <p className="mt-3 rounded-xl border border-line bg-white/[0.02] p-3.5 text-sm leading-relaxed text-muted">
                  <ShieldCheck aria-hidden="true" className="mr-1.5 inline h-4 w-4 align-[-3px] text-mint" />
                  A checksum confirms that the file matches the published hash. It does not replace a digital
                  signature, which confirms who published the file. {signing === "signed"
                    ? "This installer is digitally signed."
                    : signing === "unsigned"
                      ? "This installer is not digitally signed."
                      : "Digital signing status is not confirmed for this release."}
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="panel p-6 sm:p-7">
                <h2 className="text-xl font-semibold text-ink">Release notes</h2>
                <div className="mt-4">
                  {feed.status === "ok" && feed.featured ? (
                    <ReleaseNotes notes={feed.featured.notes} />
                  ) : feed.status === "ok" ? (
                    <p className="text-base leading-relaxed text-muted">
                      No stable release has been published yet. Release notes will appear here when it is.
                    </p>
                  ) : feed.status === "error" ? (
                    <p className="text-base leading-relaxed text-muted">
                      Release notes are not available because the release service could not be reached. Use Retry
                      above to check again.
                    </p>
                  ) : (
                    <p className="text-base leading-relaxed text-muted">
                      Release notes are not available from the public release channel yet. The website reads its
                      release notes from GitHub Releases. When the release is published, the notes appear here
                      automatically.{" "}
                      <Link href="/changelog" className="text-brand-soft underline underline-offset-4 hover:text-indigo-200">
                        See the version history
                      </Link>
                      .
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right column */}
          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-8">
            <Reveal>
              <div className="panel p-6">
                <h2 className="text-lg font-semibold text-ink">System requirements</h2>
                <dl className="mt-4 grid gap-0">
                  {[
                    ["Operating system", "Windows 10 or Windows 11 (64-bit / x64)"],
                    ["Runtime", "Bundled Node.js runtime. You do not need to install Node.js."],
                    ["Internet", "Needed for software downloads, updates, online resources and the AI Assistant."],
                    ["AI Assistant", "Optional. Uses an AI provider API key that you configure."],
                    ["Disk space", "Room for the installer plus the tools you choose to install."],
                  ].map(([label, value]) => (
                    <div key={label} className="border-b border-line/70 py-3 last:border-b-0">
                      <dt className="text-xs uppercase tracking-[0.12em] text-faint">{label}</dt>
                      <dd className="mt-1 text-base leading-relaxed text-slate-200">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-sm leading-relaxed text-faint">
                  The current release supports Windows 10/11 x64 only. Other platforms are not supported.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="panel p-6">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
                  <Check aria-hidden="true" className="h-4 w-4 text-mint" />
                  Good to know
                </h2>
                <ul className="mt-4 grid gap-2.5 text-base leading-relaxed text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-mint" />
                    DevLaunch asks for approval before it installs any software.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-mint" />
                    Your preferences, progress and feedback are stored locally in a SQLite database on your PC.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-mint" />
                    You can uninstall DevLaunch from Windows Settings at any time.
                  </li>
                </ul>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <Link href="/security" className="font-medium text-brand-soft hover:text-indigo-200">
                    Security information
                  </Link>
                  <Link href="/docs/troubleshooting" className="font-medium text-brand-soft hover:text-indigo-200">
                    Troubleshooting
                  </Link>
                  <Link href="/faq" className="font-medium text-brand-soft hover:text-indigo-200">
                    FAQ
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
