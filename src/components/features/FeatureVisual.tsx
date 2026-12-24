import { Check, Cloud, FileText, Route, ShieldCheck, Sparkles, TriangleAlert } from "lucide-react";

import type { FeatureVisual as FeatureVisualKind } from "@/data/features";

/**
 * Small illustrative UI previews for feature cards.
 * These are designed illustrations, not screenshots of the desktop app.
 */
export function FeatureVisual({ kind, accent = "brand" }: { kind: FeatureVisualKind; accent?: "brand" | "sky" | "violet" }) {
  const accentText = accent === "sky" ? "text-sky" : accent === "violet" ? "text-violet" : "text-brand-soft";
  const accentBar = accent === "sky" ? "from-sky/30 to-sky" : accent === "violet" ? "from-violet/30 to-violet" : "from-brand/30 to-sky";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full overflow-hidden rounded-xl border border-line bg-night/70 p-3.5 text-[11px] text-slate-300"
    >
      <div className="bg-grid-fine absolute inset-0 opacity-40" />
      <div className="relative">{renderVisual(kind, accentText, accentBar)}</div>
    </div>
  );
}

function renderVisual(kind: FeatureVisualKind, accentText: string, accentBar: string) {
  switch (kind) {
    case "explorer":
      return (
        <div className="space-y-1.5">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-faint">Field Explorer</p>
          {[
            { name: "Data Science", note: "Statistics, Python, insight", active: true },
            { name: "Cybersecurity", note: "Networks, systems, defence" },
            { name: "Robotics", note: "Mechanics, control, sensors" },
          ].map((row) => (
            <div
              key={row.name}
              className={`flex items-center gap-2.5 rounded-lg border px-2.5 py-2 ${
                row.active ? "border-brand/40 bg-brand/10" : "border-line bg-white/[0.02]"
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-[10px] font-semibold ${
                  row.active ? "border-brand/40 bg-brand/20 text-white" : "border-line bg-white/[0.03] text-slate-400"
                }`}
              >
                {row.name.slice(0, 1)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-slate-100">{row.name}</p>
                <p className="truncate text-[10px] text-faint">{row.note}</p>
              </div>
              {row.active ? <span className="chip border-brand/35 px-2 py-0.5 text-[9px] text-brand-soft">Selected</span> : null}
            </div>
          ))}
        </div>
      );

    case "scoring":
      return (
        <div>
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-faint">Six-dimension score</p>
            <span className={`font-mono text-[10px] ${accentText}`}>92 / 100</span>
          </div>
          <div className="mt-3 flex h-14 items-end gap-1.5">
            {[70, 86, 78, 64, 94, 82].map((value, index) => (
              <span
                key={index}
                className={`flex-1 rounded-t-md bg-gradient-to-t ${accentBar} opacity-90`}
                style={{ height: `${value}%` }}
              />
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] text-faint">
            <span>Career fit</span>
            <span>Hardware</span>
            <span>Preferences</span>
            <span>Level</span>
            <span>Learning</span>
            <span>Value</span>
          </div>
        </div>
      );

    case "hardware":
      return (
        <div className="space-y-2">
          {[
            { Icon: Check, tone: "text-mint border-mint/25 bg-mint/10", label: "Python", value: "Fits your PC" },
            { Icon: TriangleAlert, tone: "text-amber border-amber/25 bg-amber/10", label: "Heavy GPU tool", value: "Needs more memory" },
            { Icon: Cloud, tone: "text-sky border-sky/25 bg-sky/10", label: "Cloud option", value: "Lighter on your PC" },
          ].map(({ Icon, tone, label, value }) => (
            <div key={label} className="flex items-center gap-2.5 rounded-lg border border-line bg-white/[0.02] px-2.5 py-2">
              <span className={`flex h-6 w-6 items-center justify-center rounded-md border ${tone}`}>
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className="w-[92px] shrink-0 truncate font-medium text-slate-100">{label}</span>
              <span className="truncate text-[10px] text-faint">{value}</span>
            </div>
          ))}
        </div>
      );

    case "install":
      return (
        <div>
          <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-faint">
            <ShieldCheck className="h-3.5 w-3.5 text-mint" />
            Reviewed recipe
          </p>
          <ol className="mt-2.5 space-y-2">
            {["Review the steps", "Confirm the source", "Approve installation"].map((step, index) => (
              <li key={step} className="flex items-center gap-2.5 rounded-lg border border-line bg-white/[0.02] px-2.5 py-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-md border border-line bg-white/[0.03] font-mono text-[9px] text-faint">
                  {index + 1}
                </span>
                <span className="flex-1 text-slate-200">{step}</span>
                {index < 2 ? (
                  <Check className="h-3.5 w-3.5 text-mint" />
                ) : (
                  <span className="chip border-brand/35 px-2 py-0.5 text-[9px] text-brand-soft">Your approval</span>
                )}
              </li>
            ))}
          </ol>
        </div>
      );

    case "doctor":
      return (
        <div className="space-y-2">
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-faint">Environment Doctor</p>
          {[
            { label: "Runtime", value: "OK", tone: "text-mint", Icon: Check },
            { label: "PATH", value: "OK", tone: "text-mint", Icon: Check },
            { label: "Dependency", value: "Needs attention", tone: "text-amber", Icon: TriangleAlert },
          ].map(({ label, value, tone, Icon }) => (
            <div key={label} className="flex items-center gap-2.5 rounded-lg border border-line bg-white/[0.02] px-2.5 py-2">
              <Icon className={`h-3.5 w-3.5 ${tone}`} />
              <span className="flex-1 font-medium text-slate-100">{label}</span>
              <span className={`text-[10px] ${tone}`}>{value}</span>
            </div>
          ))}
        </div>
      );

    case "roadmap":
      return (
        <div>
          <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-faint">
            <Route className="h-3.5 w-3.5" />
            Learning roadmap
          </p>
          <div className="mt-2.5 space-y-2">
            {[
              { label: "Stage 1 · Foundations", state: "Done", done: true },
              { label: "Stage 2 · Core skills", state: "In progress", active: true },
              { label: "Stage 3 · Applied practice", state: "Next" },
            ].map((stage) => (
              <div
                key={stage.label}
                className={`flex items-center gap-2.5 rounded-lg border px-2.5 py-2 ${
                  stage.active ? "border-violet/35 bg-violet/10" : "border-line bg-white/[0.02]"
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border text-[9px] ${
                    stage.done
                      ? "border-mint/40 bg-mint/15 text-mint"
                      : stage.active
                        ? "border-violet/50 bg-violet/20 text-violet"
                        : "border-line text-faint"
                  }`}
                >
                  {stage.done ? <Check className="h-3 w-3" /> : null}
                </span>
                <span className="flex-1 truncate text-slate-200">{stage.label}</span>
                <span className={`text-[9px] ${stage.done ? "text-mint" : stage.active ? "text-violet" : "text-faint"}`}>
                  {stage.state}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case "projects":
      return (
        <div className="rounded-lg border border-line bg-white/[0.02] p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="font-medium text-slate-100">Build a data dashboard</p>
            <span className="chip border-brand/30 px-2 py-0.5 text-[9px] text-brand-soft">Project Lab</span>
          </div>
          <p className="mt-1 text-[10px] text-faint">Practical guidance from brief to finished project.</p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {["Python", "PostgreSQL", "Visualisation"].map((tag) => (
              <span key={tag} className="rounded-md border border-line bg-white/[0.03] px-1.5 py-0.5 text-[9px] text-slate-300">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-2.5 space-y-1.5 text-[10px] text-slate-300">
            <p className="flex items-center gap-1.5">
              <Check className="h-3 w-3 text-mint" /> Load and clean the dataset
            </p>
            <p className="flex items-center gap-1.5">
              <Check className="h-3 w-3 text-mint" /> Answer a real question with the data
            </p>
            <p className="flex items-center gap-1.5 text-faint">
              <span className="h-3 w-3 rounded-full border border-line" /> Present what you found
            </p>
          </div>
        </div>
      );

    case "knowledge":
      return (
        <div className="space-y-2">
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-faint">Knowledge Center</p>
          {[
            { title: "Official documentation", tag: "Docs" },
            { title: "Curated learning resources", tag: "Learn" },
            { title: "Reference guides for your tools", tag: "Guide" },
          ].map((row) => (
            <div key={row.title} className="flex items-center gap-2.5 rounded-lg border border-line bg-white/[0.02] px-2.5 py-2">
              <FileText className="h-3.5 w-3.5 shrink-0 text-sky" />
              <span className="flex-1 truncate text-slate-200">{row.title}</span>
              <span className="rounded-md border border-line px-1.5 py-0.5 text-[9px] text-faint">{row.tag}</span>
            </div>
          ))}
        </div>
      );

    case "assistant":
      return (
        <div className="space-y-2.5">
          <div className="ml-auto w-fit max-w-[85%] rounded-xl rounded-br-sm border border-line bg-white/[0.05] px-3 py-2 text-slate-200">
            How do I start learning Python?
          </div>
          <div className="w-fit max-w-[92%] rounded-xl rounded-bl-sm border border-violet/25 bg-violet/10 px-3 py-2.5">
            <p className="flex items-center gap-1.5 text-[10px] font-medium text-violet">
              <Sparkles className="h-3 w-3" /> AI Assistant
            </p>
            <div className="mt-2 space-y-1.5">
              <span className="block h-1.5 w-[92%] rounded-full bg-white/15" />
              <span className="block h-1.5 w-[78%] rounded-full bg-white/10" />
              <span className="block h-1.5 w-[60%] rounded-full bg-white/10" />
            </div>
          </div>
          <p className="text-[9px] text-faint">Uses an AI provider API key that you configure.</p>
        </div>
      );

    case "progress":
      return (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-faint">Career progress</p>
            <span className={`font-mono text-[10px] ${accentText}`}>62%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
            <div className={`h-full w-[62%] rounded-full bg-gradient-to-r ${accentBar}`} />
          </div>
          <div className="space-y-2">
            {[
              { label: "SQL", value: 70 },
              { label: "Python", value: 80 },
              { label: "Statistics", value: 45 },
            ].map((skill) => (
              <div key={skill.label} className="flex items-center gap-2.5">
                <span className="w-[68px] shrink-0 truncate text-[10px] text-slate-300">{skill.label}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                  <div className={`h-full rounded-full bg-gradient-to-r ${accentBar}`} style={{ width: `${skill.value}%` }} />
                </div>
                <span className="w-7 text-right font-mono text-[9px] text-faint">{skill.value}%</span>
              </div>
            ))}
          </div>
          <p className="text-[9px] text-faint">Skill gap analysis shows what to learn next.</p>
        </div>
      );
  }
}
