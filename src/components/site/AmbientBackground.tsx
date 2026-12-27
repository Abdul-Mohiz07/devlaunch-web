import { cn } from "@/lib/utils";

type AmbientBackgroundProps = {
  className?: string;
  /** Adds a subtle grid behind the glows. */
  grid?: boolean;
  variant?: "page" | "hero" | "soft";
};

/** Quiet CSS-only backdrop: a faint grid and, on hero sections, one soft wash. */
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
        <div className="absolute -top-48 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.12),transparent)]" />
      ) : null}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
    </div>
  );
}
