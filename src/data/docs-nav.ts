export type DocsNavItem = {
  href: string;
  label: string;
  description: string;
};

export const docsNav: DocsNavItem[] = [
  {
    href: "/docs",
    label: "Documentation",
    description: "Start here for an overview of these guides.",
  },
  {
    href: "/docs/getting-started",
    label: "Getting Started",
    description: "What DevLaunch is and how to choose a discipline.",
  },
  {
    href: "/docs/installation",
    label: "Installation Guide",
    description: "Download, install, launch and uninstall DevLaunch.",
  },
  {
    href: "/docs/hardware-compatibility",
    label: "Hardware Compatibility",
    description: "What compatibility results mean and when to use the cloud.",
  },
  {
    href: "/docs/learning-roadmaps",
    label: "Learning Roadmaps",
    description: "Stages, milestones, progress and skill gaps.",
  },
  {
    href: "/docs/troubleshooting",
    label: "Troubleshooting",
    description: "Fix common startup, runtime and installation problems.",
  },
];

export function getDocsNeighbours(pathname: string): {
  prev: DocsNavItem | null;
  next: DocsNavItem | null;
} {
  const index = docsNav.findIndex((item) => item.href === pathname);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? docsNav[index - 1] : null,
    next: index < docsNav.length - 1 ? docsNav[index + 1] : null,
  };
}
