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
    "DevLaunch is a Windows desktop app that takes beginners from zero experience to career-ready skills: discover a technical field, check your PC, install tools, follow a learning path for 45 disciplines, practise and build projects.",
  shortDescription:
    "A Windows desktop app for beginners: 45 technical disciplines, guided tool installation, structured learning paths and projects, with progress saved on your PC.",
  platformLabel: "Windows 10/11",
  platformLong: "Windows 10/11 (64-bit)",
  windowsRequirement: "Windows 10 or Windows 11, 64-bit (x64)",
  locale: "en_US",
  counts: {
    disciplines: 45,
    sections: 14,
  },
} as const;

export type NavItem = { href: string; label: string };

export const primaryNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/disciplines", label: "Disciplines" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/learning-content", label: "Learning Content" },
  { href: "/docs", label: "Documentation" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Product",
    items: [
      { href: "/features", label: "Features" },
      { href: "/disciplines", label: "Disciplines" },
      { href: "/how-it-works", label: "How It Works" },
      { href: "/learning-content", label: "Learning Content" },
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

/** True only when the distribution terms are confirmed through config. */
export function isFreeDownloadConfirmed(): boolean {
  return process.env.NEXT_PUBLIC_FREE_DOWNLOAD === "true";
}

export type SigningStatus = "signed" | "unsigned" | "unconfirmed";

/**
 * Digital signing status of the installer. The desktop repository's SECURITY.md
 * states the installer is unsigned, so that is the default. Set
 * NEXT_PUBLIC_SIGNING_STATUS=signed only once a signed installer is published.
 */
export function getSigningStatus(): SigningStatus {
  const value = process.env.NEXT_PUBLIC_SIGNING_STATUS;
  if (value === "signed" || value === "unconfirmed") return value;
  return "unsigned";
}

/**
 * Confirmed learning-platform figures, taken from the desktop repository
 * (docs/curriculum/CATALOGUE.md and RESOURCE_VERIFICATION.md, branch
 * feature/learning-1.1.0, commit 8163265). Update these only from that source.
 */
export const learningStats = {
  disciplines: 45,
  modules: 898,
  projects: 239,
  questions: 3278,
  exercises: 1637,
  /** Different web addresses in the curated resource library. */
  resources: 463,
  /** Links placed inside individual lessons (the same resource can appear in many lessons). */
  lessonLinks: 1920,
  fullEditionDisciplines: 4,
  compactEditionDisciplines: 41,
  fullEditionModules: 102,
  compactEditionModules: 796,
} as const;

/** Result of the separate URL audit (573 unique addresses). */
export const linkAudit = {
  unique: 573,
  openedAndRead: 442,
  redirectedAndRead: 117,
  unverified: 13,
  replaced: 1,
} as const;

/** The repository that holds the desktop app and, later, its installers. */
export const repoLinks = {
  desktop: "https://github.com/Abdul-Mohiz07/devlaunch",
  releases: "https://github.com/Abdul-Mohiz07/devlaunch/releases",
  website: "https://github.com/Abdul-Mohiz07/devlaunch-web",
  profile: "https://github.com/Abdul-Mohiz07",
} as const;
