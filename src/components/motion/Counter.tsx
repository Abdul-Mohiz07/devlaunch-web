"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { formatNumber } from "@/lib/utils";

type CounterProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
};

/**
 * Number counter. The real value is in the server-rendered HTML, so it is readable
 * without JavaScript, for crawlers and with reduced motion. The count-up only runs
 * for a number that is still below the fold when the page hydrates.
 */
export function Counter({ value, prefix = "", suffix = "", duration = 1.4, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduce) return;
    // Already on screen at load: keep the real number, no animation.
    if (node.getBoundingClientRect().top < window.innerHeight * 0.95) return;

    setShown(0);
    let raf = 0;
    const run = () => {
      let start: number | null = null;
      const total = duration * 1000;
      const tick = (now: number) => {
        if (start === null) start = now;
        const progress = Math.min(1, (now - start) / total);
        setShown(Math.round((1 - Math.pow(1 - progress, 3)) * value));
        if (progress < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduce, value, duration]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">
        {prefix}
        {formatNumber(value)}
        {suffix}
      </span>
      <span aria-hidden="true">
        {prefix}
        {formatNumber(shown)}
        {suffix}
      </span>
    </span>
  );
}
