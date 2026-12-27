import "server-only";

export type ReleaseChannel = "stable" | "prerelease";

export type ReleaseConfig = {
  /** `OWNER/REPOSITORY`, or null when not configured yet. */
  repo: string | null;
  /** True when the value is set but is not a valid `OWNER/REPOSITORY` pair. */
  invalidRepo: boolean;
  channel: ReleaseChannel;
  /** Optional server-side token for private repos or higher API limits. */
  token: string | null;
};

const DEFAULT_RELEASE_REPO = "Abdul-Mohiz07/devlaunch";
const REPO_PATTERN = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

/**
 * Read release settings from the runtime environment.
 * Nothing here is exposed to the browser.
 */
export function getReleaseConfig(): ReleaseConfig {
  const rawRepo = process.env.GITHUB_RELEASE_REPO?.trim() || DEFAULT_RELEASE_REPO;
  const rawChannel = process.env.GITHUB_RELEASE_CHANNEL?.trim().toLowerCase();
  const token = process.env.GITHUB_TOKEN?.trim() || null;

  if (!rawRepo) {
    return {
      repo: null,
      invalidRepo: false,
      channel: rawChannel === "prerelease" ? "prerelease" : "stable",
      token,
    };
  }

  const valid = REPO_PATTERN.test(rawRepo);
  return {
    repo: valid ? rawRepo : null,
    invalidRepo: !valid,
    channel: rawChannel === "prerelease" ? "prerelease" : "stable",
    token,
  };
}

export function getContactConfig() {
  const email = process.env.CONTACT_EMAIL?.trim() ?? "";
  const issuesRepoRaw = process.env.GITHUB_ISSUES_REPO?.trim() ?? "";
  const issuesRepo = REPO_PATTERN.test(issuesRepoRaw) ? issuesRepoRaw : null;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
  return { email: emailValid, issuesRepo };
}
