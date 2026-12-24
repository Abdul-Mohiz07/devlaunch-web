"use client";

import { useTransform, motion, type MotionValue } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  Compass,
  Cpu,
  FlaskConical,
  History,
  LayoutDashboard,
  Map as MapIcon,
  PackageCheck,
  RefreshCw,
  Route,
  Settings,
  SlidersHorizontal,
  Stethoscope,
  Wrench,
} from "lucide-react";

type HeroVisualProps = {
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
};

const sidebarItems = [
  { label: "Overview", Icon: LayoutDashboard, active: true },
  { label: "Field Explorer", Icon: Compass },
  { label: "Career Switcher", Icon: Route },
  { label: "Toolkits", Icon: Wrench },
  { label: "Installation Center", Icon: PackageCheck },
  { label: "Environment Doctor", Icon: Stethoscope },
  { label: "Environment Manager", Icon: SlidersHorizontal },
  { label: "Software Updates", Icon: RefreshCw },
  { label: "Learning Roadmaps", Icon: MapIcon },
  { label: "Project Lab", Icon: FlaskConical },
  { label: "Knowledge Center", Icon: BookOpen },
  { label: "AI Assistant", Icon: Bot },
  { label: "Activity History", Icon: History },
  { label: "Settings", Icon: Settings },
];

const scoreBars = [78, 92, 84, 70, 96, 88];

type ToolChip = {
  name: string;
  mono: string;
  tone: string;
  /** Percent position inside the orbit container. */
  left: string;
  top: string;
  /** Extra classes that decide which screen sizes show this chip. */
  visibility: string;
};

// Positions are hand-tuned so chips orbit the dashboard without colliding with
// the floating cards (top-right and bottom-left) or the caption below.
const toolChips: ToolChip[] = [
  { name: "Python", mono: "Py", tone: "bg-amber-400/15 text-amber-200 border-amber-300/25", left: "27%", top: "4%", visibility: "" },
  { name: "PostgreSQL", mono: "Pg", tone: "bg-sky-400/15 text-sky-200 border-sky-300/25", left: "68%", top: "3%", visibility: "hidden sm:block" },
  { name: "Git", mono: "Gt", tone: "bg-rose-400/15 text-rose-200 border-rose-300/25", left: "95%", top: "30%", visibility: "" },
  { name: "VS Code", mono: "Vs", tone: "bg-blue-400/15 text-blue-200 border-blue-300/25", left: "95%", top: "68%", visibility: "hidden sm:block" },
  { name: "Docker", mono: "Dc", tone: "bg-cyan-400/15 text-cyan-200 border-cyan-300/25", left: "74%", top: "95%", visibility: "hidden sm:block" },
  { name: "Linux", mono: "Lx", tone: "bg-slate-400/15 text-slate-200 border-slate-300/25", left: "23%", top: "95%", visibility: "hidden sm:block" },
  { name: "Arduino", mono: "Ar", tone: "bg-teal-400/15 text-teal-200 border-teal-300/25", left: "6%", top: "68%", visibility: "hidden sm:block" },
  { name: "Godot", mono: "Gd", tone: "bg-violet-400/15 text-violet-200 border-violet-300/25", left: "6%", top: "30%", visibility: "hidden lg:block" },
];

/**
 * Illustrative hero composition: an application dashboard mockup, orbiting
 * tool symbols, connection lines and floating cards. This is a designed
 * illustration, not a screenshot of the desktop application.
 */
export function HeroVisual({ parallaxX, parallaxY }: HeroVisualProps) {
  const glowX = useTransform(parallaxX, [-1, 1], [-22, 22]);
  const glowY = useTransform(parallaxY, [-1, 1], [-14, 14]);
  const cardX = useTransform(parallaxX, [-1, 1], [-7, 7]);
  const cardY = useTransform(parallaxY, [-1, 1], [-6, 6]);
  const frontX = useTransform(parallaxX, [-1, 1], [10, -10]);
  const frontY = useTransform(parallaxY, [-1, 1], [8, -8]);

  return (
    <div className="relative mx-auto flex h-[460px] w-full max-w-[580px] items-center justify-center sm:h-[520px] lg:h-[580px]">
      {/* Ambient glow */}
      <motion.div
        aria-hidden="true"
        style={{ x: glowX, y: glowY }}
        className="absolute h-[340px] w-[340px] rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.4),transparent)] blur-2xl"
      />

      {/* Connection lines (desktop only) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 580"
        fill="none"
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      >
        <defs>
          <linearGradient id="hero-line-grad" x1="0" y1="0" x2="600" y2="580" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6366F1" stopOpacity="0.7" />
            <stop offset="0.5" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="1" stopColor="#A78BFA" stopOpacity="0.65" />
          </linearGradient>
        </defs>
        <path d="M96 150 C 150 110, 200 96, 262 118" stroke="url(#hero-line-grad)" strokeWidth="1.2" className="anim-dash" />
        <path d="M500 132 C 446 100, 388 102, 342 126" stroke="url(#hero-line-grad)" strokeWidth="1.2" className="anim-dash" />
        <path d="M84 430 C 132 470, 196 478, 258 452" stroke="url(#hero-line-grad)" strokeWidth="1.2" className="anim-dash" />
        <path d="M512 420 C 462 466, 400 476, 344 452" stroke="url(#hero-line-grad)" strokeWidth="1.2" className="anim-dash" />
      </svg>

      {/* Orbit ring with tool chips */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[460px] -translate-x-1/2 -translate-y-1/2 sm:w-[560px] lg:w-[640px]"
      >
        <div className="absolute inset-[7%] rounded-full border border-dashed border-white/10" />
        <div className="anim-orbit absolute inset-0">
          {toolChips.map((tool) => (
            <div
              key={tool.name}
              className={`absolute -translate-x-1/2 -translate-y-1/2 ${tool.visibility}`}
              style={{ left: tool.left, top: tool.top }}
            >
              <div className="anim-orbit-reverse">
                <div className="glass-strong flex items-center gap-1.5 rounded-full py-1 pl-1 pr-2.5 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.9)]">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-semibold ${tool.tone}`}
                  >
                    {tool.mono}
                  </span>
                  <span className="text-[11px] font-medium text-slate-200">{tool.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dashboard mockup */}
      <motion.div style={{ x: cardX, y: cardY }} className="relative z-10 w-full max-w-[500px] px-1">
        <div className="ring-gradient glass-strong glow-brand overflow-hidden rounded-2xl shadow-[0_40px_90px_-40px_rgba(0,0,0,0.95)]">
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b border-line px-3.5 py-2.5">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
            </span>
            <span className="mx-auto flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium text-slate-300">
              DevLaunch
              <span className="text-faint">·</span>
              <span className="text-muted">Desktop</span>
            </span>
            <span className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[9px] text-faint">v0.9 RC</span>
          </div>

          <div className="flex">
            {/* Sidebar */}
            <div className="hidden w-[154px] shrink-0 flex-col gap-0.5 border-r border-line/70 p-2 md:flex">
              {sidebarItems.map(({ label, Icon, active }) => (
                <div
                  key={label}
                  className={`flex items-center gap-2 rounded-md px-2 py-[5px] text-[10px] ${
                    active
                      ? "bg-brand/20 text-white ring-1 ring-brand/40"
                      : "text-slate-400"
                  }`}
                >
                  <Icon aria-hidden="true" className="h-3 w-3 shrink-0" />
                  <span className="truncate">{label}</span>
                </div>
              ))}
            </div>

            {/* Main panel */}
            <div className="min-w-0 flex-1 p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold text-white">Overview</p>
                  <p className="text-[10px] text-faint">Data Science · just starting</p>
                </div>
                <span className="hidden items-center gap-1 rounded-full border border-line bg-white/[0.03] px-2 py-0.5 text-[9px] text-slate-300 sm:inline-flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-mint anim-pulse-dot" />
                  Environment OK
                </span>
              </div>

              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
                Recommended tools
              </p>

              <div className="mt-2 grid grid-cols-2 gap-2.5">
                {/* Python card with six score bars */}
                <div className="rounded-xl border border-line bg-white/[0.03] p-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-amber-300/25 bg-amber-400/15 text-[10px] font-semibold text-amber-200">
                      Py
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-medium text-white">Python</p>
                      <p className="truncate text-[9px] text-faint">Core language</p>
                    </div>
                  </div>
                  <div className="mt-3 flex h-9 items-end gap-1" aria-hidden="true">
                    {scoreBars.map((value, index) => (
                      <span
                        key={index}
                        className="anim-bar flex-1 rounded-sm bg-gradient-to-t from-brand/40 to-sky/90"
                        style={{ height: `${value}%`, animationDelay: `${0.5 + index * 0.09}s` }}
                      />
                    ))}
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[9px] text-faint">6-dim score</span>
                    <span className="font-mono text-[10px] font-medium text-sky">94</span>
                  </div>
                </div>

                {/* PostgreSQL card */}
                <div className="rounded-xl border border-line bg-white/[0.03] p-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-sky-300/25 bg-sky-400/15 text-[10px] font-semibold text-sky-200">
                      Pg
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-medium text-white">PostgreSQL</p>
                      <p className="truncate text-[9px] text-faint">Database</p>
                    </div>
                  </div>
                  <div className="mt-3 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[9px] text-slate-300">
                      <Cpu aria-hidden="true" className="h-3 w-3 text-mint" />
                      Hardware checked
                    </div>
                    <div className="flex items-center gap-1.5 text-[9px] text-slate-300">
                      <PackageCheck aria-hidden="true" className="h-3 w-3 text-brand-soft" />
                      Recipe available
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[9px] text-faint">6-dim score</span>
                    <span className="font-mono text-[10px] font-medium text-sky">88</span>
                  </div>
                </div>
              </div>

              {/* Roadmap progress card */}
              <div className="mt-2.5 rounded-xl border border-line bg-white/[0.03] p-3">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="flex items-center gap-1.5 font-medium text-slate-200">
                    <Route aria-hidden="true" className="h-3 w-3 text-violet" />
                    Learning roadmap
                  </span>
                  <span className="font-mono text-faint">62%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <div className="anim-bar h-full w-[62%] rounded-full bg-gradient-to-r from-brand via-sky to-violet" style={{ animationDelay: "0.7s" }} />
                </div>
                <div className="mt-2 flex items-center justify-between text-[9px] text-faint">
                  <span>Data Science</span>
                  <span className="flex items-center gap-1 text-slate-300">
                    Next step
                    <ArrowUpRight aria-hidden="true" className="h-2.5 w-2.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating card: hardware check */}
      <motion.div
        style={{ x: frontX, y: frontY }}
        className="absolute -right-1 top-3 z-20 w-[176px] sm:-right-4 sm:top-8 sm:w-[196px]"
      >
        <div className="glass-strong anim-float rounded-2xl p-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-mint/25 bg-mint/10 text-mint">
              <Cpu aria-hidden="true" className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-white">Hardware check</p>
              <p className="truncate text-[10px] text-faint">Python · fits your PC</p>
            </div>
          </div>
          <div className="mt-2.5 flex gap-1" aria-hidden="true">
            <span className="h-1 flex-1 rounded-full bg-mint/70" />
            <span className="h-1 flex-1 rounded-full bg-mint/70" />
            <span className="h-1 flex-1 rounded-full bg-mint/70" />
            <span className="h-1 flex-1 rounded-full bg-white/10" />
          </div>
        </div>
      </motion.div>

      {/* Floating card: learning progress */}
      <motion.div
        style={{ x: frontX, y: frontY }}
        className="absolute -left-1 bottom-2 z-20 hidden w-[186px] sm:-left-3 sm:bottom-8 sm:block sm:w-[204px]"
      >
        <div className="glass-strong anim-float-slow rounded-2xl p-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet/25 bg-violet/10 text-violet">
              <Route aria-hidden="true" className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-white">Learning progress</p>
              <p className="truncate text-[10px] text-faint">Roadmap · in progress</p>
            </div>
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
              <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-violet to-sky" />
            </div>
            <span className="font-mono text-[9px] text-slate-300">62%</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
