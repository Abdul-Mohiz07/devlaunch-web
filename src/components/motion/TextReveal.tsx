"use client";

import { motion, useReducedMotion } from "motion/react";

type TextRevealProps = {
  text: string;
  /** Number of leading words that stay plain. The rest use the gradient. */
  gradientFrom?: number;
  className?: string;
  /** Rendered element. Defaults to a span. */
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  /** Animate on mount instead of when scrolled into view. */
  onMount?: boolean;
};

/**
 * Word-by-word entrance for headings. Words are inline-block so the layout
 * never shifts. The full text stays in the DOM for search engines.
 */
export function TextReveal({
  text,
  gradientFrom,
  className,
  as = "span",
  delay = 0,
  onMount = false,
}: TextRevealProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const Wrapper = motion[as];

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.055,
        delayChildren: reduce ? 0 : delay,
      },
    },
  };

  const child = {
    hidden: { opacity: 0, y: reduce ? 0 : "0.5em", filter: reduce ? "blur(0px)" : "blur(6px)" },
    show: {
      opacity: 1,
      y: "0em",
      filter: "blur(0px)",
      transition: { duration: reduce ? 0.2 : 0.6, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  const viewProps = onMount
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, amount: 0.4 } };

  return (
    <Wrapper className={className} variants={container} initial="hidden" {...viewProps}>
      {words.map((word, index) => {
        const gradient = gradientFrom !== undefined && index >= gradientFrom;
        return (
          <motion.span
            key={`${word}-${index}`}
            variants={child}
            className="inline-block whitespace-pre"
          >
            <span className={gradient ? "text-gradient" : undefined}>{word}</span>
            {index < words.length - 1 ? " " : ""}
          </motion.span>
        );
      })}
    </Wrapper>
  );
}
