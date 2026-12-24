"use client";

import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string | ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  gradientFrom?: number;
  className?: string;
  as?: "h1" | "h2" | "h3";
  titleClassName?: string;
};

/** Eyebrow, animated heading and supporting text used at the top of sections. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  gradientFrom,
  className,
  as = "h2",
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal y={10}>
          <p className="eyebrow mb-4">{eyebrow}</p>
        </Reveal>
      ) : null}
      {typeof title === "string" ? (
        <TextReveal
          as={as}
          text={title}
          gradientFrom={gradientFrom}
          className={cn(
            "text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]",
            titleClassName,
          )}
        />
      ) : (
        <div
          className={cn(
            "text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]",
            titleClassName,
          )}
        >
          {title}
        </div>
      )}
      {description ? (
        <Reveal delay={0.1} className={cn("mt-4 text-base leading-relaxed text-muted sm:text-lg", align === "center" && "mx-auto")}>
          {description}
        </Reveal>
      ) : null}
    </div>
  );
}
