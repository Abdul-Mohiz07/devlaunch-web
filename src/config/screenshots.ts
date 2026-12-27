/**
 * Real screenshots of the DevLaunch desktop app, captured from the
 * 1.1.0 development build (feature/learning-1.1.0) running with a throwaway
 * profile. Hardware figures shown in them belong to the capture machine.
 * Files live in `public/screenshots/` and are 1440 × 900.
 */
type Shot = { readonly src: string; readonly alt: string; readonly label: string };

export const SHOT_WIDTH = 1440;
export const SHOT_HEIGHT = 900;

export const appScreenshots = {
  overview: {
    src: "/screenshots/overview.webp",
    label: "Overview",
    alt: "DevLaunch Overview screen with toolkit readiness, hardware health, installation queue, roadmap progress, recommended next steps and recent activity.",
  },
  fields: {
    src: "/screenshots/fields.webp",
    label: "Field Explorer",
    alt: "DevLaunch Field Explorer showing the Data Science discipline with what professionals do, hardware baseline, essential skills, languages and roles, and its learning path.",
  },
  toolkits: {
    src: "/screenshots/toolkits.webp",
    label: "Toolkits",
    alt: "DevLaunch Smart Toolkit Generator listing recommended tools for Data Science, each with a hardware compatibility check.",
  },
  install: {
    src: "/screenshots/install.webp",
    label: "Installation Center",
    alt: "DevLaunch Installation Center with the installation queue and approval controls.",
  },
  roadmap: {
    src: "/screenshots/roadmap.webp",
    label: "Learning Roadmap",
    alt: "DevLaunch Learning Center showing the Data Science learning path, its edition, module progress and upcoming milestones.",
  },
  practice: {
    src: "/screenshots/practice.webp",
    label: "Lesson exercises and quiz",
    alt: "A DevLaunch lesson with practical exercises that state when you are right, followed by a multiple-choice check of understanding.",
  },
  projects: {
    src: "/screenshots/projects.webp",
    label: "Project Lab",
    alt: "DevLaunch Project Lab showing a beginner Data Science project with implementation milestones, a testing checklist and a repository link field.",
  },
  assistant: {
    src: "/screenshots/assistant.webp",
    label: "AI Assistant",
    alt: "DevLaunch AI Technical Assistant with suggested questions about installation, hardware and terminal errors.",
  },
  knowledge: {
    src: "/screenshots/knowledge.webp",
    label: "Knowledge Center",
    alt: "DevLaunch Knowledge Center with learning resources and technical references.",
  },
  envmanager: {
    src: "/screenshots/envmanager.webp",
    label: "Environment Manager",
    alt: "DevLaunch Environment Manager for creating and managing development environment profiles.",
  },
} as const satisfies Record<string, Shot>;

export type ScreenshotKey = keyof typeof appScreenshots;
