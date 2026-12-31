import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { AlertTriangle, Check, ShieldCheck } from "lucide-react";

import { AmbientBackground } from "@/components/site/AmbientBackground";
import { SectionHeading } from "@/components/site/SectionHeading";
import { getSigningStatus } from "@/config/site";
import { getContactConfig } from "@/lib/release-config";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: "Security",
  description:
    "How DevLaunch approaches security: installer checksums, digital signing status, approval-based software installation, local API key handling and this website's security posture.",
  path: "/security",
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

export default function SecurityPage() {
  const signing = getSigningStatus();
  const contact = getContactConfig();

  const signingStatement =
    signing === "signed"
      ? "The current installer is digitally signed."
      : signing === "unsigned"
        ? "The current installer is not digitally signed."
        : "The digital signing status of the current installer has not been confirmed yet for this website.";

  return (
    <>
      <section className="relative overflow-x-clip pb-10 pt-32 sm:pt-36">
        <AmbientBackground variant="hero" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Security"
            title="Security information"
            description={`How DevLaunch handles installers, software installation, API keys and your data. Last updated: ${LAST_UPDATED}.`}
            gradientFrom={1}
          />
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="grid gap-10">
          <Section id="approach" title="Our approach">
            <ul>
              <li>
                <strong>Local first.</strong> Your data stays in a local SQLite database on your PC. There is no
                DevLaunch account and no cloud sync in the documented feature set.
              </li>
              <li>
                <strong>Approval before action.</strong> Software is installed only through reviewed installation
                recipes and only after you approve.
              </li>
              <li>
                <strong>Your keys stay yours.</strong> The AI Assistant uses an AI provider API key that you
                configure. It is stored on your device.
              </li>
              <li>
                <strong>A quiet website.</strong> This website loads no tracking scripts and stores no secrets in
                browser-side code.
              </li>
            </ul>
          </Section>

          <Section id="installer" title="Installer integrity">
            <p>{signingStatement}</p>
            <p>
              Every published release can include a <strong>SHA-256 checksum</strong> for the installer. The download
              page shows the checksum from the GitHub Release asset, and the{" "}
              <Link href="/download">download page</Link> explains how to verify it with Windows PowerShell:
            </p>
            <pre
              tabIndex={0}
              role="region"
              aria-label="PowerShell command to check the installer hash"
              className="mt-3 max-w-full overflow-x-auto rounded-xl border border-line bg-night/70 px-4 py-3 font-mono text-[0.875rem] leading-relaxed text-sky-100"
            >
              <code>Get-FileHash .\DevLaunch-Setup-&lt;version&gt;.exe -Algorithm SHA256</code>
            </pre>
            <p>
              A checksum confirms that the file matches the published hash. It does not replace a digital signature.
              Only a valid digital signature confirms who published the installer. A checksum alone cannot prove
              who created a file.
            </p>
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-line bg-white/[0.02] p-4 text-base leading-relaxed text-muted">
              {signing === "signed" ? (
                <Check aria-hidden="true" className="mt-[5px] h-4 w-4 shrink-0 text-mint" />
              ) : (
                <ShieldCheck aria-hidden="true" className="mt-[5px] h-4 w-4 shrink-0 text-sky" />
              )}
              <p>
                Windows SmartScreen may show a warning for unsigned or newly published installers. Continue only if
                the file comes from this official website and its checksum matches.
              </p>
            </div>
          </Section>

          <Section id="software-installation" title="Software installation">
            <p>
              The Installation Center uses reviewed installation recipes. It explains each step, asks for your
              explicit approval, and runs the installer on your PC. It does not install software silently in the
              background. The Environment Doctor helps you spot missing dependencies and environment problems before
              they block your work.
            </p>
          </Section>

          <Section id="api-keys" title="AI Assistant and API keys">
            <p>
              The AI Assistant is optional and requires an AI provider API key that you add in Settings. Requests go
              from your device to the AI provider you configure, under that provider&apos;s terms. Based on the
              documented design, stored API keys are encrypted with AES-256-GCM where applicable. Do not share your
              API key with anyone, and revoke it at your provider if you think it was exposed.
            </p>
          </Section>

          <Section id="website" title="This website">
            <ul>
              <li>
                The site is server-rendered and loads no third-party analytics, advertising or chat widgets.
              </li>
              <li>
                Release data is read on the server from the public GitHub Releases API. Any optional GitHub token is
                kept in a server-side environment variable and is never sent to the browser.
              </li>
              <li>
                The website does not store secrets in <code>NEXT_PUBLIC_</code> variables. Values in{" "}
                <code>NEXT_PUBLIC_</code> variables are public by design (site URL, feature flags).
              </li>
              <li>
                Release downloads link directly to the published GitHub Release asset. This website does not host
                or modify installer files.
              </li>
            </ul>
          </Section>

          <Section id="report" title="Reporting a security issue">
            {contact.email ? (
              <p>
                Send a security report to{" "}
                <a href={`mailto:${contact.email}?subject=${encodeURIComponent("DevLaunch security report")}`}>
                  {contact.email}
                </a>{" "}
                with the details and the steps to reproduce the issue. Please do not open a public issue for
                vulnerabilities.
              </p>
            ) : contact.issuesRepo ? (
              <p>
                Reports are tracked through the public issue tracker. For vulnerabilities, open a minimal issue to
                ask for a private channel, or use the{" "}
                <Link href="/contact">Contact page</Link>.
              </p>
            ) : (
              <p>
                No dedicated security contact channel is configured yet. The{" "}
                <Link href="/contact">Contact page</Link> lists the channels that are available. Until a private
                channel exists, please do not publish exploit details.
              </p>
            )}
          </Section>

          <div className="flex items-start gap-3 rounded-2xl border border-amber/30 bg-amber/[0.06] p-5 text-base leading-relaxed text-amber-50/90" role="note">
            <AlertTriangle aria-hidden="true" className="mt-[5px] h-4 w-4 shrink-0 text-amber" />
            <div>
              <p className="font-semibold text-amber-100">Open items to confirm before launch</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Installer digital signing status. Set NEXT_PUBLIC_SIGNING_STATUS to signed or unsigned once known.</li>
                <li>The encryption details for stored AI API keys in the current desktop build.</li>
                <li>Whether the installer verifies installed files or recipes before running them.</li>
                <li>A dedicated security contact address, once one exists.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
