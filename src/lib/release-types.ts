/**
 * Shared release types. Safe to import from client components.
 * Data fetching lives in `src/lib/releases.ts` (server only).
 */

export type ReleaseChannel = "stable" | "prerelease";

export type ReleaseStage = "stable" | "release-candidate";

export type ReleaseAsset = {
  name: string;
  url: string;
  size: number;
  sizeLabel: string;
  sha256: string | null;
};

export type ReleaseInfo = {
  tag: string;
  version: string;
  title: string;
  stage: ReleaseStage;
  publishedAt: string | null;
  htmlUrl: string;
  notes: string;
  installer: ReleaseAsset | null;
};

export type ReleaseFeedOk = {
  status: "ok";
  source: "github";
  repository: string;
  channel: ReleaseChannel;
  /** Featured release for the configured channel. Never a pre-release on the stable channel. */
  featured: ReleaseInfo | null;
  latestStable: ReleaseInfo | null;
  latestPrerelease: ReleaseInfo | null;
  all: ReleaseInfo[];
  fetchedAt: string;
};

export type ReleaseFeedUnconfigured = {
  status: "unconfigured";
  channel: ReleaseChannel;
  reason: "missing" | "invalid";
};

export type ReleaseFeedError = {
  status: "error";
  channel: ReleaseChannel;
  repository: string;
  message: string;
  httpStatus?: number;
};

export type ReleaseFeed = ReleaseFeedOk | ReleaseFeedUnconfigured | ReleaseFeedError;
