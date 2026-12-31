import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";

import { AmbientBackground } from "@/components/site/AmbientBackground";
import { SectionHeading } from "@/components/site/SectionHeading";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How the DevLaunch website and the DevLaunch desktop application handle data: local SQLite storage, AI API keys, external services, internet-dependent features and your choices.",
  path: "/privacy",
});

const LAST_UPDATED = "December 24, 2026";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="min-w-0 scroll-mt-28">
      <h2 id={id} className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
        {title}
      </h2>
      <div className="prose-doc mt-3">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <section className="relative overflow-x-clip pb-10 pt-32 sm:pt-36">
        <AmbientBackground variant="hero" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Privacy"
            title="Privacy Policy"
            description={`What this website and the DevLaunch desktop app do with data. Last updated: ${LAST_UPDATED}.`}
            gradientFrom={0}
          />
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="grid gap-10">
          <Section id="summary" title="In short">
            <ul>
              <li>
                <strong>This website</strong> has no accounts, no contact form and no tracking or analytics scripts.
                It does not collect data from the desktop app.
              </li>
              <li>
                <strong>The desktop app</strong> keeps your preferences, learning progress and feedback in a local
                SQLite database on your PC.
              </li>
              <li>
                Some features need internet and send requests to external services: AI Assistant (to the AI provider
                you configure), software downloads and updates, and links in the Knowledge Center.
              </li>
              <li>
                We do not claim that no data ever leaves your device. When you use an online feature, the related
                request goes to the service involved.
              </li>
            </ul>
          </Section>

          <Section id="website" title="This website">
            <p>
              The DevLaunch website is a server-rendered website. It does not create accounts, set advertising or
              tracking cookies, or run analytics scripts. The reserved analytics setting stays off, and no
              third-party analytics loader is included.
            </p>
            <p>
              The hosting provider may keep standard server request logs such as IP address, browser user agent,
              time of request and the page requested. These logs are used to run and secure the service. The
              website loads its fonts from its own files, not from a third-party font service.
            </p>
            <p>
              Links to external services, such as GitHub Releases, open those services directly. Their own privacy
              policies apply. If a contact email is shown on the Contact page, it opens your own email program; the
              website itself does not send or store the message.
            </p>
          </Section>

          <Section id="desktop" title="The DevLaunch desktop application">
            <p>
              DevLaunch is a local desktop application that runs with a bundled Node.js runtime and stores its data
              in a local SQLite database on your computer. Based on the documented behaviour of the application:
            </p>
            <ul>
              <li>
                <strong>Local storage.</strong> Preferences, chosen disciplines and career paths, learning progress,
                activity history and your saved feedback are stored in the local SQLite database.
              </li>
              <li>
                <strong>Feedback.</strong> Feedback you save in DevLaunch is stored locally in the app&apos;s
                database. It is not sent to a DevLaunch server by the documented features.
              </li>
              <li>
                <strong>AI Assistant.</strong> It uses an AI provider API key that you configure in Settings. When you
                ask the assistant a question, the request goes to the AI provider you selected, under your key and
                that provider&apos;s terms. The documented design encrypts stored API keys with AES-256-GCM where
                applicable.
              </li>
              <li>
                <strong>Software installation.</strong> The Installation Center uses reviewed installation recipes
                and only installs software after your explicit approval. Download requests go to the software source
                involved. Nothing is installed silently.
              </li>
              <li>
                <strong>Updates and online resources.</strong> Checking for software updates can contact GitHub and
                software vendors. The Knowledge Center links to learning resources and official documentation on
                external sites.
              </li>
            </ul>
            <p>
              DevLaunch does not operate a user account system or a cloud sync service in its documented feature set.
              This website does not add telemetry to the desktop application.
            </p>
          </Section>

          <Section id="internet" title="Features that need internet">
            <p>
              The app itself runs locally, but these features use the network when you use them: installing or
              updating software, checking for updates, opening online learning resources, and talking to the AI
              Assistant. When you are offline, these features are not available; local planning, roadmaps and saved
              data remain on your PC.
            </p>
          </Section>

          <Section id="choices" title="Your choices">
            <ul>
              <li>
                Leave the AI API key empty if you do not want the AI Assistant to contact an AI provider.
              </li>
              <li>
                Review every installation step before you approve it. Installation Center never installs software
                without your approval.
              </li>
              <li>
                Delete your local data by removing the DevLaunch data folder shown in the app&apos;s Settings, or by
                uninstalling the application. Read the{" "}
                <Link href="/docs/troubleshooting">Troubleshooting guide</Link> for backup and restore notes.
              </li>
            </ul>
          </Section>

          <Section id="children" title="Students and younger users">
            <p>
              DevLaunch is made for students and beginners. It does not ask for your name, address, date of birth or
              payment details, and the documented features do not collect personal data from children.
            </p>
          </Section>

          <Section id="changes" title="Changes to this policy">
            <p>
              If this policy changes, the update date at the top of this page changes too. Questions about privacy
              can be sent through the channels listed on the <Link href="/contact">Contact page</Link>.
            </p>
          </Section>

          <div className="flex items-start gap-3 rounded-2xl border border-amber/30 bg-amber/[0.06] p-5 text-base leading-relaxed text-amber-50/90" role="note">
            <AlertTriangle aria-hidden="true" className="mt-[5px] h-4 w-4 shrink-0 text-amber" />
            <div>
              <p className="font-semibold text-amber-100">Open items to confirm before launch</p>
              <p className="mt-1.5">
                The desktop source code was not available while this page was written. Confirm these points against
                the current build and update the text if needed:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>The exact local data folder path and the list of tables stored in SQLite.</li>
                <li>The exact API key storage method and the scope of AES-256-GCM encryption.</li>
                <li>The full list of external endpoints contacted by updates, installation recipes and the Knowledge Center.</li>
                <li>Whether any optional telemetry or crash reporting exists in the desktop build.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
