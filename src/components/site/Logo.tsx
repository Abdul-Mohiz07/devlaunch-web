import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  markOnly?: boolean;
  /** Size of the mark in pixels. */
  size?: number;
};

/** DevLaunch logo mark and wordmark. Inline SVG, no image request. */
export function Logo({ className, markOnly = false, size = 30 }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="dl-logo-grad" x1="3" y1="3" x2="29" y2="29" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A5B4FC" />
            <stop offset="0.5" stopColor="#6366F1" />
            <stop offset="1" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect x="1.5" y="1.5" width="29" height="29" rx="9" fill="url(#dl-logo-grad)" />
        <rect x="1.5" y="1.5" width="29" height="29" rx="9" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <path d="M9 9.5H15.2C20.6 9.5 23.5 12.2 23.5 16.25C23.5 20.3 20.6 23 15.2 23H9V9.5Z" fill="#080B14" fillOpacity="0.92" />
        <path d="M13 13.2H15.4C17.9 13.2 19.3 14.3 19.3 16.25C19.3 18.2 17.9 19.3 15.4 19.3H13V13.2Z" fill="url(#dl-logo-grad)" />
        <circle cx="24.5" cy="8" r="2.2" fill="#38BDF8" stroke="#080B14" strokeWidth="1.2" />
      </svg>
      {markOnly ? null : (
        <span className="text-[1.05rem] font-semibold tracking-tight text-ink">
          Dev<span className="text-gradient">Launch</span>
        </span>
      )}
    </span>
  );
}
