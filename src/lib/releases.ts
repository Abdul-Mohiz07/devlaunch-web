import "server-only";

import { getReleaseConfig } from "@/lib/release-config";
import type { ReleaseAsset, ReleaseFeed, ReleaseInfo, ReleaseStage } from "@/lib/release-types";
import { formatBytes, stripLeadingV } from "@/lib/utils";

export type {
  ReleaseAsset,
  ReleaseFeed,
  ReleaseFeedError,
  ReleaseFeedOk,
  ReleaseFeedUnconfigured,
  ReleaseInfo,
  ReleaseStage,
} from "@/lib/release-types";

type GitHubAsset = {
  name?: string;
  browser_download_url?: string;
  size?: number;
  digest?: string | null;
};

type GitHubRelease = {
  tag_name?: string;
  name?: string;
  body?: string | null;
  prerelease?: boolean;
  draft?: boolean;
  html_url?: string;
  published_at?: string | null;
  assets?: GitHubAsset[];
};

const INSTALLER_PATTERN = /^DevLaunch-Setup-.*\.exe$/i;
const PRERELEASE_HINT = /(?:^|[^a-z])(alpha|beta|rc|pre|preview|canary|nightly|dev)(?:[^a-z]|$)/i;
const CHECKSUM_FILE_PATTERN = /^SHA-?256SUMS(\.txt)?$/i;

function stageOf(release: GitHubRelease): ReleaseStage {
  const label = `${release.tag_name ?? ""} ${release.name ?? ""}`;
  // A release is only treated as stable when GitHub marks it as a full release
  // AND neither the tag nor the name hints at a pre-release.
  if (release.prerelease === true) return "release-candidate";
  if (PRERELEASE_HINT.test(label)) return "release-candidate";
  return "stable";
}

function sha256FromDigest(digest: string | null | undefined): string | null {
  if (!digest) return null;
  const match = /^sha256:([a-f0-9]{64})$/i.exec(digest.trim());
  return match ? match[1].toLowerCase() : null;
}

function pickInstallerAsset(assets: GitHubAsset[]): GitHubAsset | null {
  const usable = assets.filter(
    (asset) => typeof asset.name === "string" && typeof asset.browser_download_url === "string",
  );
  return (
    usable.find((asset) => INSTALLER_PATTERN.test(asset.name ?? "")) ??
    usable.find((asset) => /\.exe$/i.test(asset.name ?? "")) ??
    null
  );
}

/** Try to read a SHA-256 hash from a published SHA256SUMS asset in the same release. */
async function sha256FromChecksumFile(
  assets: GitHubAsset[],
  installerName: string,
  fresh: boolean,
): Promise<string | null> {
  const checksumAsset = assets.find(
    (asset) =>
      typeof asset.name === "string" &&
      CHECKSUM_FILE_PATTERN.test(asset.name) &&
      typeof asset.browser_download_url === "string",
  );
  if (!checksumAsset?.browser_download_url) return null;
  try {
    const response = await fetch(checksumAsset.browser_download_url, fresh
      ? { cache: "no-store" }
      : { next: { revalidate: 300 } });
    if (!response.ok) return null;
    const text = await response.text();
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      const match = /^([a-f0-9]{64})\s+\*?(.+)$/i.exec(trimmed) ?? /^(.+?)\s*[:=]\s*([a-f0-9]{64})$/i.exec(trimmed);
      if (!match) continue;
      if (match[1].length === 64 && match[2].trim().replace(/^\*/, "") === installerName) {
        return match[1].toLowerCase();
      }
      if (match[1] === installerName && match[2].length === 64) {
        return match[2].toLowerCase();
      }
    }
  } catch {
    // A missing checksum file is not a release failure. The UI shows "not published".
  }
  return null;
}

async function mapRelease(release: GitHubRelease, fresh: boolean): Promise<ReleaseInfo | null> {
  const tag = release.tag_name?.trim();
  if (!tag) return null;
  const assets = Array.isArray(release.assets) ? release.assets : [];
  const installerAsset = pickInstallerAsset(assets);

  let installer: ReleaseAsset | null = null;
  if (installerAsset && installerAsset.name && installerAsset.browser_download_url) {
    const size = typeof installerAsset.size === "number" ? installerAsset.size : 0;
    const sha256 =
      sha256FromDigest(installerAsset.digest) ??
      (await sha256FromChecksumFile(assets, installerAsset.name, fresh));
    installer = {
      name: installerAsset.name,
      url: installerAsset.browser_download_url,
      size,
      sizeLabel: size > 0 ? formatBytes(size) : "Size not published",
      sha256,
    };
  }

  return {
    tag,
    version: stripLeadingV(tag),
    title: release.name?.trim() || `DevLaunch ${stripLeadingV(tag)}`,
    stage: stageOf(release),
    publishedAt: release.published_at ?? null,
    htmlUrl: release.html_url ?? "",
    notes: release.body?.trim() ?? "",
    installer,
  };
}

/**
 * Read published releases from GitHub and select the release for the
 * configured channel. Never falls back to invented data.
 */
export async function getReleaseFeed(options: { fresh?: boolean } = {}): Promise<ReleaseFeed> {
  const fresh = options.fresh === true;
  const config = getReleaseConfig();

  if (!config.repo) {
    return {
      status: "unconfigured",
      channel: config.channel,
      reason: config.invalidRepo ? "invalid" : "missing",
    };
  }

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "devlaunch-website",
  };
  if (config.token) headers.Authorization = `Bearer ${config.token}`;

  let response: Response;
  try {
    response = await fetch(
      `https://api.github.com/repos/${config.repo}/releases?per_page=50`,
      fresh
        ? { headers, cache: "no-store" }
        : { headers, next: { revalidate: 300, tags: ["devlaunch-releases"] } },
    );
  } catch {
    return {
      status: "error",
      channel: config.channel,
      repository: config.repo,
      message: "The release service could not be reached. Check the connection and try again.",
    };
  }

  if (!response.ok) {
    let message = `GitHub Releases returned HTTP ${response.status}.`;
    if (response.status === 404) {
      message = "The configured release repository or its releases were not found (HTTP 404).";
    } else if (response.status === 403 || response.status === 429) {
      message = "The GitHub Releases rate limit was reached. Try again in a few minutes.";
    }
    return {
      status: "error",
      channel: config.channel,
      repository: config.repo,
      message,
      httpStatus: response.status,
    };
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    return {
      status: "error",
      channel: config.channel,
      repository: config.repo,
      message: "The release service returned an unreadable response.",
    };
  }

  if (!Array.isArray(payload)) {
    return {
      status: "error",
      channel: config.channel,
      repository: config.repo,
      message: "The release service returned an unexpected payload.",
    };
  }

  const rawReleases = (payload as GitHubRelease[]).filter(
    (release) => release && release.draft !== true && typeof release.tag_name === "string",
  );

  const mapped = await Promise.all(rawReleases.map((release) => mapRelease(release, fresh)));
  const all = mapped.filter((release): release is ReleaseInfo => release !== null);

  const latestStable = all.find((release) => release.stage === "stable") ?? null;
  const latestPrerelease = all.find((release) => release.stage === "release-candidate") ?? null;

  const featured =
    config.channel === "stable" ? latestStable : (latestPrerelease ?? latestStable);

  return {
    status: "ok",
    source: "github",
    repository: config.repo,
    channel: config.channel,
    featured,
    latestStable,
    latestPrerelease,
    all,
    fetchedAt: new Date().toISOString(),
  };
}
