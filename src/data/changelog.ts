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
 * connected. Nothing here is invented: entries are limited to versions and
 * facts reported in the website brief. When a release feed is configured, the
 * changelog page shows the real release notes instead.
 */
export const fallbackReleases: FallbackRelease[] = [
  {
    version: "1.0.0",
    stage: "planned",
    dateLabel: "Planned",
    title: "Final stable release",
    notes: [
      "The final stable v1.0.0 release is planned separately.",
      "It has not been released yet. This page will update automatically when the installer and GitHub Release are published.",
    ],
    verified: true,
  },
  {
    version: "0.9.0",
    stage: "release-candidate",
    dateLabel: "Release candidate",
    title: "Latest reported release candidate",
    notes: [
      "Latest reported release candidate of DevLaunch.",
      "Installer name: DevLaunch-Setup-0.9.0.exe (approximately 35.48 MB).",
      "Detailed release notes are not published on this website yet. They will appear here when the public release feed is connected.",
    ],
    installer: { name: "DevLaunch-Setup-0.9.0.exe", sizeLabel: "≈ 35.48 MB" },
    verified: false,
  },
  ...[
    "0.8.0",
    "0.7.0",
    "0.6.0",
    "0.5.0",
    "0.4.2",
    "0.4.1",
    "0.4.0",
  ].map<FallbackRelease>((version) => ({
    version,
    stage: "historical",
    dateLabel: "Earlier version",
    title: `DevLaunch v${version}`,
    notes: [
      "Listed in the DevLaunch release history.",
      "Change details for this version have not been verified for publication on this website yet.",
    ],
    verified: false,
  })),
];
