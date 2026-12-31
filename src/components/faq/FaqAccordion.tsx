"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";

import type { FaqItem } from "@/data/faq";
import { cn } from "@/lib/utils";

/** Accessible accordion with animated open and close states. */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <div className="grid gap-3">
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;
        return (
          <div
            key={item.q}
            className={cn(
              "panel overflow-hidden transition-colors duration-300",
              isOpen && "border-brand/35",
            )}
          >
            <h2>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-slate-100 [text-wrap:pretty] sm:text-[1.0625rem] transition-colors hover:text-white sm:px-6 sm:py-5"
              >
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-brand-soft transition-transform duration-300",
                    isOpen && "rotate-45 border-brand/40 bg-brand/15",
                  )}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h2>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="content"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0.01 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[70ch] px-5 pb-5 text-base leading-relaxed text-muted sm:px-6 sm:pb-6">{item.a}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
