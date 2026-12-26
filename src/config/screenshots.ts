/**
 * Real screenshots of the DevLaunch desktop app.
 * Source: `docs/images/` on the DEVLaunch repository (branch feature/learning-1.1.0).
 * The commit SHA pins the files so the links stay stable.
 */
const RELEASE_COMMIT = "0411db9d67127e5031c699924c0d37fa99df4fb4";
const SCREENSHOT_BASE = `https://raw.githubusercontent.com/Abdul-Mohiz07/devlaunch/${RELEASE_COMMIT}/docs/images`;

export const appScreenshots = {
  overview: {
    src: `${SCREENSHOT_BASE}/overview.png`,
    alt: "DevLaunch desktop app Overview screen showing toolkit readiness, hardware health, installation queue, roadmap progress and recommended next steps.",
  },
  toolkits: {
    src: `${SCREENSHOT_BASE}/toolkits.png`,
    alt: "DevLaunch desktop app Toolkits screen showing the Smart Toolkit Generator with recommended tools and hardware compatibility.",
  },
  roadmaps: {
    src: `${SCREENSHOT_BASE}/roadmaps.png`,
    alt: "DevLaunch desktop app Learning Roadmaps screen showing the Data Science career roadmap, skill gap analysis and stage 1 details.",
  },
} as const;
