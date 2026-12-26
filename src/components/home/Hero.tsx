"use client";

import Image from "next/image";
import Link from "next/link";
import type { PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, type Variants } from "motion/react";
import { ArrowRight, Download, Sparkles } from "lucide-react";

import { Magnetic } from "@/components/motion/Magnetic";
import { TextReveal } from "@/components/motion/TextReveal";
import { appScreenshots } from "@/config/screenshots";
import { isFreeDownloadConfirmed, siteConfig } from "@/config/site";

export function Hero() {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 55, damping: 18, mass: 0.6 });
  const parallaxY = useSpring(rawY, { stiffness: 55, damping: 18, mass: 0.6 });

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
    rawY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const resetParallax = () => {
    rawX.set(0);
    rawY.set(0);
  };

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
      onPointerMove={handlePointerMove}
      onPointerLeave={resetParallax}
      className="relative overflow-x-clip pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-40"
      aria-labelledby="hero-heading"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="bg-grid mask-fade absolute inset-0 opacity-70" />
        <div className="absolute -top-48 left-1/2 h-[560px] w-[980px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.3),transparent)] blur-2xl" />
        <div className="absolute -left-44 top-1/3 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.15),transparent)] blur-2xl" />
        <div className="absolute -right-32 top-24 h-[460px] w-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(167,139,250,0.18),transparent)] blur-2xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.02fr_1fr] lg:gap-8">
        <motion.div variants={container} initial="hidden" animate="show" className="relative z-10 text-center lg:text-left">
          <motion.div variants={item} className="flex justify-center lg:justify-start">
            <span className="chip border-brand/30 bg-brand/10 text-slate-200">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-brand-soft" />
              Windows-first IT &amp; engineering career platform
            </span>
          </motion.div>

          <h1
            id="hero-heading"
            className="mt-6 text-[2.55rem] font-semibold leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-[4.15rem]"
          >
            <TextReveal text="Your Technical Career" onMount delay={0.15} />
            <span className="block">
              <TextReveal text="Starts Here." gradientFrom={0} onMount delay={0.38} />
            </span>
          </h1>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-xl text-lg font-medium leading-snug text-slate-200 sm:text-xl lg:mx-0"
          >
            Discover the tools, build the skills, and launch your career in technology.
          </motion.p>

          <motion.p variants={item} className="mx-auto mt-4 max-w-xl text-[0.98rem] leading-relaxed text-muted lg:mx-0">
            DevLaunch brings software discovery, hardware compatibility, guided installations,
            learning roadmaps, and practical projects into one beginner-friendly platform.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <Magnetic strength={7}>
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

          <motion.p variants={item} className="mt-5 text-[0.82rem] text-faint">
            {siteConfig.platformLabel} · 64-bit{freeConfirmed ? " · Free to download" : ""}
            <span className="mx-2 text-slate-700">|</span>
            <Link href="/download" className="text-slate-400 underline decoration-slate-600 underline-offset-4 transition-colors hover:text-slate-200">
              See release status
            </Link>
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 26, scale: reduce ? 1 : 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: reduce ? 0.3 : 0.9, delay: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <motion.div
            style={{ x: parallaxX, y: parallaxY }}
            className="ring-gradient glass-strong glow-brand overflow-hidden rounded-2xl p-1.5 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.95)]"
          >
            <Image
              src={appScreenshots.overview.src}
              alt={appScreenshots.overview.alt}
              width={1320}
              height={860}
              priority
              sizes="(min-width: 1024px) 520px, 100vw"
              className="h-auto w-full rounded-xl"
            />
          </motion.div>
          <p className="relative z-30 mx-auto mt-2 w-fit rounded-full border border-line bg-night/85 px-3.5 py-1 text-center text-[11px] text-muted backdrop-blur-sm lg:mr-8">
            Real screenshot — DevLaunch desktop app, Overview screen.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
