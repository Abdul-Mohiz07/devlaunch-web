import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";

import { Callout, DocHeader, DocSection, DocsPager } from "@/components/docs/DocBlocks";
import { getSigningStatus, reportedRelease, siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Installation Guide",
  description:
    "How to download, install, launch and uninstall DevLaunch on Windows 10/11 (64-bit), including SmartScreen warnings for unsigned installers and runtime notes.",
  path: "/docs/installation",
});

export default function InstallationPage() {
  const signing = getSigningStatus();

  const smartScreenText =
    signing === "signed"
      ? "This installer is digitally signed, so SmartScreen should recognise the publisher. If you still see a warning, confirm the file name and SHA-256 checksum before you continue."
      : signing === "unsigned"
        ? "This installer is not digitally signed. Windows SmartScreen may show “Windows protected your PC” the first time you run it. Choose More info → Run anyway only if you downloaded the file from this official website and its SHA-256 checksum matches the published value."
        : "Digital signing status has not been confirmed for this release yet. If Windows SmartScreen shows a warning, continue only if you downloaded the file from this official website and its SHA-256 checksum matches the published value.";

  return (
    <article>
      <DocHeader
        eyebrow="Installation Guide"
        title="Install DevLaunch on Windows"
        lead="DevLaunch is a Windows 10/11 (64-bit) desktop application. This guide covers download, installation, first launch and removal."
      />

      <div className="prose-doc mt-10 grid gap-10">
        <DocSection id="before-you-start" title="Before you start">
          <ul>
            <li>
              <strong>Operating system:</strong> Windows 10 or Windows 11, 64-bit (x64).
            </li>
            <li>
              <strong>Node.js:</strong> you do not need to install Node.js. DevLaunch bundles its own Node.js
              runtime.
            </li>
            <li>
              <strong>Installer name:</strong> <code>DevLaunch-Setup-&lt;version&gt;.exe</code>. The latest reported
              release candidate installer is <code>{reportedRelease.installerName}</code> (approximately{" "}
              {reportedRelease.installerSizeLabel.replace("≈ ", "")}).
            </li>
            <li>
              <strong>Release status:</strong> check the <Link href="/download">download page</Link> before you
              download. If no stable release is listed yet, do not use installer files from other websites.
            </li>
          </ul>
        </DocSection>

        <DocSection id="download" title="1. Download the installer">
          <p>
            Open the <Link href="/download">download page</Link>. When a release is published, the main button
            downloads the installer from the official GitHub Release and shows its file size and SHA-256 checksum.
          </p>
          <p>
            Save the file to your Downloads folder. You can verify it before running it; the download page has the
            PowerShell command and the published checksum.
          </p>
        </DocSection>

        <DocSection id="run-installer" title="2. Run the installer">
          <p>
            Double-click <code>DevLaunch-Setup-&lt;version&gt;.exe</code> and follow the steps shown by the Windows
            installer. DevLaunch uses a standard Windows installer package, so the process looks familiar: accept
            the location, let it copy the files, and finish.
          </p>
          <div className="not-prose mt-4">
            <Callout tone="warn" title="Windows SmartScreen warning">
              {smartScreenText}
            </Callout>
          </div>
        </DocSection>

        <DocSection id="launch" title="3. Launch DevLaunch">
          <p>
            Start DevLaunch from the shortcut created by the installer or from the Start menu. The app opens in its
            own desktop window.
          </p>
          <p>
            Behind the window, DevLaunch runs a local service with its bundled runtime and stores your data in a
            local SQLite database on your PC. On first launch, open <strong>Overview</strong> and then{" "}
            <strong>Field Explorer</strong> to choose a discipline.
          </p>
        </DocSection>

        <DocSection id="updates" title="4. Updates">
          <p>
            The Software Updates section inside DevLaunch checks for newer versions. When a new release is
            published, the website download page and changelog update from the same GitHub Release.
          </p>
        </DocSection>

        <DocSection id="uninstall" title="5. Uninstall DevLaunch">
          <ol>
            <li>
              Open <strong>Windows Settings</strong> and go to <strong>Apps → Installed apps</strong>.
            </li>
            <li>
              Find <strong>DevLaunch</strong> in the list and choose <strong>Uninstall</strong>.
            </li>
            <li>Follow the prompts of the uninstaller.</li>
          </ol>
          <p>
            Uninstalling removes the program files. Your saved preferences, roadmaps and history live in the local
            data folder that DevLaunch uses. If you also want to remove that data, delete the folder shown in
            DevLaunch Settings. Back up the folder first if you may want to restore your progress later.
          </p>
          <div className="not-prose mt-4">
            <Callout tone="tip" title="Moving to a new PC?">
              Copy the local data folder before you uninstall. See{" "}
              <Link href="/docs/troubleshooting#backup-and-restore">Backup and restore</Link> in the Troubleshooting
              guide.
            </Callout>
          </div>
        </DocSection>

        <DocSection id="requirements" title="System requirements">
          <ul>
            <li>Windows 10 or Windows 11, 64-bit (x64)</li>
            <li>Free disk space for the installer and the tools you choose to install</li>
            <li>Internet connection for software downloads, updates, online resources and the AI Assistant</li>
            <li>
              An AI provider API key only if you want to use the AI Assistant. All other sections work without it.
            </li>
          </ul>
          <p>
            {siteConfig.platformLong} is the only supported platform for the current release.
          </p>
        </DocSection>

        <div className="not-prose">
          <Callout tone="info" title="Something not working?">
            Read the <Link href="/docs/troubleshooting">Troubleshooting guide</Link> for startup, runtime,
            installation and PATH problems.
          </Callout>
        </div>
      </div>

      <div className="not-prose mt-8">
        <Link href="/download" className="btn btn-primary h-11 px-5 text-sm">
          <Download aria-hidden="true" className="h-4 w-4" />
          Go to the download page
        </Link>
      </div>

      <DocsPager path="/docs/installation" />
    </article>
  );
}
