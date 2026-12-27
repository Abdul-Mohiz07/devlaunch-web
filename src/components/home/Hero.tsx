"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowRight, Download } from "lucide-react";

import { Magnetic } from "@/components/motion/Magnetic";
import { TextReveal } from "@/components/motion/TextReveal";
import { Shot } from "@/components/product/Shot";
import { isFreeDownloadConfirmed, siteConfig } from "@/config/site";

export function Hero() {
  const reduce = useReducedMotion();
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.1, delayChildren: reduce ? 0 : 0.12 } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.25 : 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const freeConfirmed = isFreeDownloadConfirmed();

  return (
    <section
      className="relative overflow-x-clip pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-40"
      aria-labelledby="hero-heading"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="bg-grid mask-fade absolute inset-0 opacity-60" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show" className="relative z-10 text-center lg:text-left">
          <motion.div variants={item} className="flex justify-center lg:justify-start">
            <span className="chip border-line-strong bg-white/[0.03] text-slate-200">
              Windows desktop app · 45 technical disciplines
            </span>
          </motion.div>

          <h1
            id="hero-heading"
            className="mt-6 text-[2.4rem] font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]"
          >
            <TextReveal text="From zero experience" onMount delay={0.15} />
            <span className="block">
              <TextReveal text="to career-ready skills." gradientFrom={1} onMount delay={0.38} />
            </span>
          </h1>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-xl text-lg font-medium leading-snug text-slate-200 sm:text-xl lg:mx-0"
          >
            Your technical career journey, all in one place.
          </motion.p>

          <motion.p variants={item} className="mx-auto mt-4 max-w-xl text-[0.98rem] leading-relaxed text-muted lg:mx-0">
            Discover your technical career path, prepare your computer, learn the right skills, build real-world projects
            and track your progress, all from one desktop platform for beginners and career changers.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <Magnetic strength={5}>
              <Link href="/download" className="btn btn-primary h-12 w-full px-6 text-[0.95rem] sm:w-auto sm:px-7">
                <Download aria-hidden="true" className="h-[18px] w-[18px]" />
                Download DevLaunch
              </Link>
            </Magnetic>
            <Link href="/features" className="btn btn-secondary h-12 w-full px-6 text-[0.95rem] sm:w-auto">
              Explore Features
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.p variants={item} className="mt-5 text-[0.82rem] leading-relaxed text-faint">
            {siteConfig.platformLabel} · 64-bit{freeConfirmed ? " · Free to download" : ""}
            <span className="mx-2 text-slate-700">|</span>
            The first installer is not released yet.{" "}
            <Link href="/download" className="text-slate-400 underline decoration-slate-600 underline-offset-4 transition-colors hover:text-slate-200">
              See release status
            </Link>
          </motion.p>
        </motion.div>

        <div className="relative">
          <Shot name="overview" priority sizes="(min-width: 1024px) 620px, 100vw" />
        </div>
      </div>
    </section>
  );
}
