import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

import { AmbientBackground } from "@/components/site/AmbientBackground";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[78svh] items-center overflow-x-clip pb-20 pt-36">
      <AmbientBackground variant="hero" />
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <p className="font-mono text-sm font-semibold tracking-[0.2em] text-brand-soft">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          This page did not launch.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted">
          The address may be misspelled, or the page may have moved. Head back to the homepage or explore the
          documentation.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary h-11 px-5 text-sm">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to home
          </Link>
          <Link href="/docs" className="btn btn-secondary h-11 px-5 text-sm">
            <Compass aria-hidden="true" className="h-4 w-4" />
            Documentation
          </Link>
        </div>
      </div>
    </section>
  );
}
