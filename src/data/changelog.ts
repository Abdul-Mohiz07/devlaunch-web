export type FallbackRelease = {
  version: string;
  stage: "planned" | "release-candidate" | "historical";
  dateLabel: string;
  title: string;
  notes: string[];
  installer?: { name: string; sizeLabel: string };
  /** True when detailed notes have been verified against the desktop changelog. */
  verified: boolean;
};

/**
 * Display-only release history used when no public GitHub Releases feed is
 * connected. Nothing here is invented: the entry is limited to what the
 * desktop repository's own progress page states. When the release feed lists
 * published releases, the changelog page shows their real notes instead.
 */
export const fallbackReleases: FallbackRelease[] = [
  {
    version: "1.1.0",
    stage: "planned",
    dateLabel: "In development",
    title: "Learning platform for 45 disciplines",
    notes: [
      "A learning path for every one of the 45 disciplines, in six levels from orientation to expert.",
      "898 modules, 239 projects, 3,278 quiz questions and 1,637 practical exercises written and integrated. Human review and learner trials are still outstanding.",
      "A personal learning companion with study days and opt-in reminders. The Windows notification behaviour is still being tested on Windows.",
      "This version has not been released. No installer is published.",
    ],
    verified: true,
  },
];
