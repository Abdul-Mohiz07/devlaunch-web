import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Force a plain anchor tag (external links, file downloads). */
  external?: boolean;
  download?: boolean;
  "aria-label"?: string;
};

const variants = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "btn-ghost",
} as const;

const sizes = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base sm:h-[3.25rem] sm:px-7 sm:text-[1.0625rem]",
} as const;

/** Shared button link. Uses next/link for internal routes and <a> for external URLs. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  download,
  ...rest
}: ButtonLinkProps) {
  const classes = cn("btn", variants[variant], sizes[size], className);
  const isPlainAnchor = external || download || /^(https?:|mailto:)/.test(href);

  if (isPlainAnchor) {
    const isHttp = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(isHttp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: "" } : {})}
        aria-label={rest["aria-label"]}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={rest["aria-label"]}>
      {children}
    </Link>
  );
}
