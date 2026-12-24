/**
 * Public site configuration for DevLaunch.
 * Only values that are safe to ship to the browser live here.
 * Server-only settings (release repository, tokens, contact email) are read in
 * `src/lib/release-config.ts` and on the server pages that need them.
 */

export const siteConfig = {
  name: "DevLaunch",
  slogan: "Discover. Install. Learn. Build.",
  title: "DevLaunch — Discover. Install. Learn. Build.",
  description:
    "Explore technical careers, discover the right software, check hardware compatibility, follow learning roadmaps, and build practical projects with DevLaunch.",
  shortDescription:
    "A Windows-first IT and engineering career launch platform for beginners and students.",
  platformLabel: "Windows 10/11",
  platformLong: "Windows 10/11 (64-bit)",
  windowsRequirement: "Windows 10 or Windows 11, 64-bit (x64)",
  locale: "en_US",
  counts: {
    disciplines: 45,
    sections: 14,
    scoreDimensions: 6,
  },
} as const;

export type NavItem = { href: string; label: string };

export const primaryNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/disciplines", label: "Disciplines" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/docs", label: "Documentation" },
  { href: "/changelog", label: "Changelog" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Product",
    items: [
      { href: "/features", label: "Features" },
      { href: "/disciplines", label: "Disciplines" },
      { href: "/how-it-works", label: "How It Works" },
      { href: "/download", label: "Download" },
      { href: "/changelog", label: "Changelog" },
    ],
  },
  {
    title: "Resources",
    items: [
      { href: "/docs", label: "Documentation" },
      { href: "/docs/getting-started", label: "Getting Started" },
      { href: "/docs/installation", label: "Installation Guide" },
      { href: "/docs/hardware-compatibility", label: "Hardware Compatibility" },
      { href: "/docs/learning-roadmaps", label: "Learning Roadmaps" },
      { href: "/docs/troubleshooting", label: "Troubleshooting" },
    ],
  },
  {
    title: "Trust",
    items: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/security", label: "Security" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact & Feedback" },
    ],
  },
];

/**
 * Facts reported by the DevLaunch team for the current pre-release.
 * They are display-only fallbacks shown when no public GitHub Release feed is
 * connected. No installer link is ever built from these values.
 */
export const reportedRelease = {
  version: "0.9.0",
  stage: "release-candidate" as const,
  installerName: "DevLaunch-Setup-0.9.0.exe",
  installerSizeLabel: "≈ 35.48 MB",
  plannedStableVersion: "1.0.0",
};

/** The 14 sections of the desktop application. */
export const appSections = [
  "Overview",
  "Field Explorer",
  "Career Switcher / My Career Paths",
  "Toolkits",
  "Installation Center",
  "Environment Doctor",
  "Environment Manager",
  "Software Updates",
  "Learning Roadmaps",
  "Project Lab",
  "Knowledge Center",
  "AI Assistant",
  "Activity History",
  "Settings",
] as const;

export const stageOrder = [
  { key: "discover", label: "Discover" },
  { key: "install", label: "Install" },
  { key: "learn", label: "Learn" },
  { key: "build", label: "Build" },
] as const;

/** True only when the distribution terms are confirmed through config. */
export function isFreeDownloadConfirmed(): boolean {
  return process.env.NEXT_PUBLIC_FREE_DOWNLOAD === "true";
}

export type SigningStatus = "signed" | "unsigned" | "unconfirmed";

/** Digital signing status of the installer. Never assumed. */
export function getSigningStatus(): SigningStatus {
  const value = process.env.NEXT_PUBLIC_SIGNING_STATUS;
  if (value === "signed" || value === "unsigned") return value;
  return "unconfirmed";
}
