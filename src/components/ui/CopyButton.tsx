"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

type CopyButtonProps = {
  value: string;
  label?: string;
  className?: string;
  /** Accessible name for the copied text, e.g. "checksum". */
  subject?: string;
};

/** Copy-to-clipboard button with visible and announced feedback. */
export function CopyButton({ value, label = "Copy", className, subject = "text" }: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const area = document.createElement("textarea");
        area.value = value;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        ok = document.execCommand("copy");
        document.body.removeChild(area);
      } catch {
        ok = false;
      }
    }
    setStatus(ok ? "copied" : "failed");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2200);
  };

  return (
    <span className="inline-flex shrink-0 items-center gap-2">
      <button
        type="button"
        onClick={copy}
        className={cn(
          "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-400/45 bg-surface/70 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-line-strong hover:bg-surface-2 hover:text-white",
          className,
        )}
      >
        {status === "copied" ? (
          <Check aria-hidden="true" className="h-3.5 w-3.5 text-mint" />
        ) : status === "failed" ? (
          <TriangleAlert aria-hidden="true" className="h-3.5 w-3.5 text-rose" />
        ) : (
          <Copy aria-hidden="true" className="h-3.5 w-3.5" />
        )}
        <span>{status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : label}</span>
        {/* The accessible name starts with the visible label (WCAG 2.5.3) and adds what is copied. */}
        <span className="sr-only">{status === "idle" ? ` ${subject} to clipboard` : ""}</span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {status === "copied" ? `${subject} copied to clipboard` : status === "failed" ? `Could not copy ${subject}` : ""}
      </span>
    </span>
  );
}
