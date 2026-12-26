/**
 * Real screenshots of the DevLaunch desktop app.
 * Files live in `public/screenshots/` (copied from `docs/images/` on branch
 * feature/learning-1.1.0 of Abdul-Mohiz07/devlaunch).
 */
export const appScreenshots = {
  overview: {
    src: "/screenshots/overview.png",
    alt: "DevLaunch desktop app Overview screen showing toolkit readiness, hardware health, installation queue, roadmap progress and recommended next steps.",
  },
  toolkits: {
    src: "/screenshots/toolkits.png",
    alt: "DevLaunch desktop app Toolkits screen showing the Smart Toolkit Generator with recommended tools and hardware compatibility.",
  },
  roadmaps: {
    src: "/screenshots/roadmaps.png",
    alt: "DevLaunch desktop app Learning Roadmaps screen showing the Data Science career roadmap, skill gap analysis and stage 1 details.",
  },
} as const;
