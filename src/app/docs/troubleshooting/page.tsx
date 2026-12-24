import type { Metadata } from "next";
import Link from "next/link";

import { Callout, DocHeader, DocSection, DocsPager } from "@/components/docs/DocBlocks";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Troubleshooting",
  description:
    "Fix common DevLaunch problems: the app does not start, missing runtime, failed installation, PATH problems, software installation issues, and backup and restore.",
  path: "/docs/troubleshooting",
});

export default function TroubleshootingPage() {
  return (
    <article>
      <DocHeader
        eyebrow="Troubleshooting"
        title="Troubleshooting DevLaunch"
        lead="Most problems have a simple cause. Work through the section that matches your issue, then check Environment Doctor inside the app."
      />

      <div className="prose-doc mt-10 grid gap-10">
        <DocSection id="app-does-not-start" title="The application does not start">
          <ul>
            <li>Confirm that you use Windows 10 or Windows 11, 64-bit (x64). Older or 32-bit Windows is not supported.</li>
            <li>Close DevLaunch completely and start it again from the Start menu shortcut.</li>
            <li>
              If a security program blocked the app or the installer, allow DevLaunch and try again. Only download
              the installer from the official <Link href="/download">download page</Link>.
            </li>
            <li>Check that the installation finished. If you cancelled it, run the installer again.</li>
            <li>Restart Windows after a fresh install, then start DevLaunch again.</li>
          </ul>
        </DocSection>

        <DocSection id="missing-runtime" title="Missing runtime">
          <p>
            DevLaunch bundles its own Node.js runtime, so you do not need to install Node.js yourself. If the app
            reports a missing runtime:
          </p>
          <ol>
            <li>Run the installer again and let it complete without skipping steps.</li>
            <li>Install DevLaunch to a folder where your user account has write access.</li>
            <li>If your antivirus removed files from the installation folder, restore them or reinstall.</li>
          </ol>
          <div className="not-prose mt-4">
            <Callout tone="info" title="Do not install Node.js to fix this">
              Installing a separate Node.js version is not needed for DevLaunch and does not repair a broken
              installation. A clean reinstall is the reliable fix.
            </Callout>
          </div>
        </DocSection>

        <DocSection id="installation-failures" title="Installation failures">
          <ul>
            <li>Close DevLaunch before you run the installer again.</li>
            <li>Make sure there is enough free disk space.</li>
            <li>Check that the downloaded file is complete and matches the published SHA-256 checksum on the download page.</li>
            <li>Temporarily pause security software only if you trust the file and it matches the checksum, then run the installer again.</li>
            <li>Restart Windows and try the installer once more.</li>
          </ul>
          <p>
            Never run an installer named like DevLaunch that came from another website or a file-sharing link.
          </p>
        </DocSection>

        <DocSection id="path-problems" title="PATH problems">
          <p>
            Many developer tools add themselves to the Windows <code>PATH</code> so you can run them from a
            terminal. If a tool works in one place but not another, PATH is a common cause.
          </p>
          <ol>
            <li>Open <strong>Environment Doctor</strong> in DevLaunch and look for the missing dependency or PATH warning.</li>
            <li>After a tool changes PATH, close and reopen your terminal and DevLaunch so they pick up the new value.</li>
            <li>If a tool was installed while DevLaunch was open, use <strong>Environment Manager</strong> to review the environment, then restart the app.</li>
            <li>If a PATH entry points to a folder that no longer exists, remove it and reinstall that tool.</li>
          </ol>
        </DocSection>

        <DocSection id="software-installation-issues" title="Software installation issues">
          <ul>
            <li>Installation Center only runs reviewed installation recipes, and only after you approve. If no recipe is listed for a tool, install it manually from the official vendor site.</li>
            <li>If an installation stops halfway, run Environment Doctor, then try the recipe again.</li>
            <li>Make sure your internet connection is stable. Large installers can fail on a dropped connection.</li>
            <li>Close the program being updated before you approve its installation.</li>
            <li>Use the official software source. Third-party installers can break your environment.</li>
          </ul>
        </DocSection>

        <DocSection id="backup-and-restore" title="Backup and restore">
          <p>
            DevLaunch stores your preferences, roadmaps, progress and feedback in a local SQLite database on your
            PC. Backing it up takes a minute and saves hours of lost progress.
          </p>
          <ol>
            <li>Close DevLaunch so the database file is not in use.</li>
            <li>
              Copy the local DevLaunch data folder to a safe place, such as an external drive or a personal backup
              folder. The app shows the data folder location in <strong>Settings</strong>.
            </li>
            <li>
              To restore, close DevLaunch, put the backup folder back in place, then open DevLaunch again.
            </li>
          </ol>
          <div className="not-prose mt-4">
            <Callout tone="warn" title="Do not delete the data folder to fix a bug">
              Removing local data deletes your progress. Back it up first and keep the backup until the app works
              again.
            </Callout>
          </div>
        </DocSection>

        <DocSection id="still-stuck" title="Still stuck?">
          <p>
            Check the <Link href="/faq">FAQ</Link> and the <Link href="/contact">Contact page</Link>. Only contact
            channels that are actually available are listed there, and you will never see a form that does not
            send.
          </p>
        </DocSection>
      </div>

      <DocsPager path="/docs/troubleshooting" />
    </article>
  );
}
