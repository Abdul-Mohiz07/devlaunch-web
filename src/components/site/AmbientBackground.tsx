import { cn } from "@/lib/utils";

type AmbientBackgroundProps = {
  className?: string;
  /** Adds a subtle grid behind the glows. */
  grid?: boolean;
  variant?: "page" | "hero" | "soft";
};

/** CSS-only ambient lighting. No JS, no scroll listeners. */
export function AmbientBackground({ className, grid = true, variant = "page" }: AmbientBackgroundProps) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      {grid ? (
        <div
          className={cn(
            "absolute inset-0 bg-grid",
            variant === "hero" ? "mask-fade opacity-70" : "mask-fade-bottom opacity-40",
          )}
        />
      ) : null}
      {variant === "hero" ? (
        <>
          <div className="absolute -top-40 left-1/2 h-[520px] w-[880px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.28),transparent)] blur-2xl" />
          <div className="absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.16),transparent)] blur-2xl" />
          <div className="absolute -right-32 top-24 h-[460px] w-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(167,139,250,0.18),transparent)] blur-2xl" />
        </>
      ) : variant === "soft" ? (
        <div className="absolute left-1/2 top-0 h-[360px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.14),transparent)] blur-2xl" />
      ) : (
        <>
          <div className="absolute left-1/2 top-0 h-[380px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.16),transparent)] blur-2xl" />
          <div className="absolute -right-24 top-52 h-[300px] w-[300px] rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.1),transparent)] blur-2xl" />
        </>
      )}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
    </div>
  );
}
