import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bug, ExternalLink, Info, Lightbulb, Mail, MessageSquare, Users, Wrench } from "lucide-react";

import { AmbientBackground } from "@/components/site/AmbientBackground";
import { SectionHeading } from "@/components/site/SectionHeading";
import { getContactConfig } from "@/lib/release-config";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Feedback",
  description:
    "Contact DevLaunch about general inquiries, bug reports, feature suggestions, installation issues and contributions. Only real, configured channels are shown.",
  path: "/contact",
});

const topics = [
  {
    Icon: MessageSquare,
    title: "General inquiries",
    description: "Questions about DevLaunch, this website or the release roadmap.",
    subject: "DevLaunch inquiry",
    issueTitle: "Question: ",
  },
  {
    Icon: Bug,
    title: "Bug reports",
    description: "Something does not work as expected. Tell us what you did, what happened and what you expected.",
    subject: "DevLaunch bug report",
    issueTitle: "Bug: ",
  },
  {
    Icon: Lightbulb,
    title: "Feature suggestions",
    description: "Ideas for disciplines, tools, roadmaps or improvements to the website.",
    subject: "DevLaunch feature suggestion",
    issueTitle: "Feature request: ",
  },
  {
    Icon: Wrench,
    title: "Installation issues",
    description: "Problems with the installer, startup, PATH or environment checks. Read Troubleshooting first.",
    subject: "DevLaunch installation issue",
    issueTitle: "Installation issue: ",
  },
  {
    Icon: Users,
    title: "Contribution inquiries",
    description: "Questions about contributing recipes, resources or discipline content.",
    subject: "DevLaunch contribution",
    issueTitle: "Contribution: ",
  },
];

export default function ContactPage() {
  const { email, issuesRepo } = getContactConfig();
  const anyChannel = Boolean(email || issuesRepo);

  const mailUrl = (subject: string) =>
    email ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : null;
  const issueUrl = (title: string) =>
    issuesRepo ? `https://github.com/${issuesRepo}/issues/new?title=${encodeURIComponent(title)}` : null;

  return (
    <>
      <section className="relative overflow-x-clip pb-10 pt-32 sm:pt-36">
        <AmbientBackground variant="hero" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Contact"
            title="Contact & Feedback"
            description="Questions, bug reports, ideas and installation problems are all welcome. This page only shows channels that are actually available."
            gradientFrom={0}
          />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 sm:px-8">
        {anyChannel ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              {topics.map(({ Icon, title, description, subject, issueTitle }) => {
                const mail = mailUrl(subject);
                const issue = issueUrl(issueTitle);
                return (
                  <article key={title} className="panel flex h-full flex-col p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand-soft">
                        <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                      </span>
                      <div>
                        <h2 className="text-base font-semibold text-white">{title}</h2>
                        <p className="mt-1.5 text-base leading-relaxed text-muted">{description}</p>
                      </div>
                    </div>
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {mail ? (
                        <a href={mail} className="btn btn-primary h-9 px-3.5 text-sm">
                          <Mail aria-hidden="true" className="h-4 w-4" />
                          Email
                        </a>
                      ) : null}
                      {issue ? (
                        <a
                          href={issue}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary h-9 px-3.5 text-sm"
                        >
                          <ExternalLink aria-hidden="true" className="h-4 w-4" />
                          Open a GitHub issue
                        </a>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-line bg-white/[0.02] p-5 text-sm leading-relaxed text-muted">
              <p className="flex items-start gap-2">
                <Info aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-sky" />
                <span>
                  This page has no contact form, so nothing is submitted to or stored by this website.
                  {email ? (
                    <>
                      {" "}
                      Email links open your own mail program and send to <span className="font-mono text-slate-300">{email}</span>.
                    </>
                  ) : null}{" "}
                  GitHub issues are public, so never include API keys, personal files or other sensitive data.
                </span>
              </p>
            </div>
          </>
        ) : (
          <div className="panel relative overflow-hidden p-6 sm:p-8" role="note">
            <div aria-hidden="true" className="absolute -right-16 -top-20 h-48 w-48 rounded-full bg-brand/15 blur-3xl" />
            <div className="relative">
              <span className="chip border-amber/30 bg-amber/10 text-amber-100">
                <Info aria-hidden="true" className="h-3.5 w-3.5" />
                Contact channels are being set up
              </span>
              <h2 className="mt-4 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                A direct contact channel is not available yet.
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
                No contact form is shown here because it would not send anywhere. The DevLaunch team has not
                configured a public email address or issue tracker for this website yet. When a channel is
                configured, it appears on this page.
              </p>

              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {topics.map(({ Icon, title, description }) => (
                  <div key={title} className="rounded-xl border border-line bg-night/40 p-4">
                    <p className="flex items-center gap-2 text-sm font-medium text-slate-100">
                      <Icon aria-hidden="true" className="h-4 w-4 text-brand-soft" />
                      {title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-faint">{description}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 border-t border-line pt-5">
                <p className="text-base font-medium text-slate-200">While you wait, these guides may help:</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link href="/docs/troubleshooting" className="btn btn-secondary h-10 px-4 text-sm">
                    Troubleshooting guide
                  </Link>
                  <Link href="/faq" className="btn btn-secondary h-10 px-4 text-sm">
                    FAQ
                  </Link>
                  <Link href="/download" className="btn btn-ghost h-10 px-4 text-sm">
                    Release status
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
