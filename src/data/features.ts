import type { ScreenshotKey } from "@/config/screenshots";

export type FeatureIcon =
  | "compass"
  | "route"
  | "toolkit"
  | "package"
  | "stethoscope"
  | "layers"
  | "map"
  | "flask"
  | "book"
  | "bot"
  | "trending"
  | "bell";

export type Feature = {
  slug: string;
  /** Name of the section as it appears in the desktop app. */
  title: string;
  short: string;
  description: string;
  points: string[];
  icon: FeatureIcon;
  /** Real app screenshot for this feature, when one exists. */
  shot?: ScreenshotKey;
  /** Honest limit or condition the reader should know about. */
  note?: string;
};

/**
 * Only features that exist in the desktop app (branch feature/learning-1.1.0).
 * Every claim below was checked against the app's code, data or screens.
 */
export const features: Feature[] = [
  {
    slug: "field-explorer",
    title: "Field Explorer",
    short: "Explore 45 technical disciplines before you commit.",
    description:
      "Browse every discipline in one place. For each field you see what professionals actually do, the skills and languages it needs, typical roles, how hard it is for a beginner and what hardware it expects.",
    points: [
      "45 disciplines across computing, IT, data and engineering",
      "What professionals do, essential skills, languages and roles",
      "Beginner difficulty and a hardware baseline for each field",
      "A recommended learning order and a link into its learning path",
    ],
    icon: "compass",
    shot: "fields",
  },
  {
    slug: "career-pathways",
    title: "Career Pathways",
    short: "Keep the fields you are considering and pick a primary one.",
    description:
      "Add the disciplines you are weighing as active career paths and mark one as primary. The Overview, the next-step suggestions and the toolkit follow the paths you chose, so the app always starts from your goal.",
    points: [
      "Several active career paths, one of them primary",
      "Overview and recommendations follow your active paths",
      "Switch the primary field when your plans change",
    ],
    icon: "route",
    shot: "overview",
  },
  {
    slug: "toolkits",
    title: "Toolkits",
    short: "See the software a field really uses, and whether your PC can run it.",
    description:
      "Each discipline has a toolkit of recommended software. Every tool explains why you need it, names an alternative and checks your hardware, so you know before downloading whether it will run well.",
    points: [
      "A plain-language reason for every tool",
      "A hardware check for each tool: can your laptop run it?",
      "Free, open-source and cloud alternatives are labelled",
      "Links to each tool's official site and documentation",
    ],
    icon: "toolkit",
    shot: "toolkits",
  },
  {
    slug: "installation-center",
    title: "Installation Center",
    short: "Install supported tools through a queue you control.",
    description:
      "Prepare an installation and DevLaunch shows the exact command first. Nothing is installed until you approve it. Jobs run through the Windows package manager, one after another, and you can cancel or retry them.",
    points: [
      "A command preview that matches what will actually run",
      "Explicit approval before every installation",
      "A queue that keeps going after a failed or cancelled job",
      "A history of everything installed or attempted",
    ],
    icon: "package",
    shot: "install",
    note: "Needs the Windows package manager (winget), which ships with Windows 11 and current Windows 10.",
  },
  {
    slug: "environment-doctor",
    title: "Environment Doctor",
    short: "Find out what is missing before something breaks.",
    description:
      "Scan your PC for the pieces a development setup depends on: Python, Node.js, Git, your PATH and winget. The Doctor reports what it found, explains problems and offers a fix only from a fixed list of known repairs.",
    points: [
      "Checks Python, Node.js, Git, PATH and winget readiness",
      "Explains problems in beginner-friendly words",
      "Offers only known, listed fixes, never arbitrary commands",
    ],
    icon: "stethoscope",
  },
  {
    slug: "environment-manager",
    title: "Environment Manager",
    short: "Keep reproducible environment profiles.",
    description:
      "Create named profiles for Python venv, Conda, Node.js or Docker environments, list the packages each needs and export a manifest you can reuse on another machine.",
    points: [
      "Python venv, Conda, Node.js and Docker profiles",
      "A package list per profile, exported as a manifest",
      "Create, review and delete profiles at any time",
    ],
    icon: "layers",
    shot: "envmanager",
  },
  {
    slug: "learning-roadmaps",
    title: "Learning Roadmaps",
    short: "Six levels from first look to expert, for every discipline.",
    description:
      "Every one of the 45 disciplines has a learning path in six levels: Orientation, Beginner, Foundation, Intermediate, Advanced and Expert. Lessons come with practical exercises, quizzes, projects and a placement check if you already know some of it.",
    points: [
      "898 modules across 45 paths, each with exercises and a quiz",
      "Estimated hours and a weekly-goal forecast to finish a level",
      "A placement check so you can skip what you already know",
      "A Courses and books library to go deeper",
    ],
    icon: "map",
    shot: "roadmap",
    note: "Four paths (Data Science, DevOps, Networking, Web Development) are the full-depth edition. The other 41 are a shorter compact edition.",
  },
  {
    slug: "project-lab",
    title: "Project Lab",
    short: "Turn what you learn into work you can show.",
    description:
      "Each path ends in practical projects. A project breaks into milestones you tick off, comes with a testing checklist and the skills it trains, and lets you link your own GitHub repository and keep notes.",
    points: [
      "239 projects across the 45 disciplines",
      "Milestones and a testing checklist for every project",
      "A status for every project, starting at Not Started",
      "Link a GitHub repository and keep project notes",
    ],
    icon: "flask",
    shot: "projects",
  },
  {
    slug: "knowledge-center",
    title: "Knowledge Center",
    short: "Curated documentation, free courses and interactive labs.",
    description:
      "A searchable library of official documentation, free courses and labs, filterable by type and level. Bookmark what you want to come back to; the larger library with cost and last-check dates lives in the Learning Center.",
    points: [
      "Filter by type and level, search, bookmark",
      "Official and free resources are labelled",
      "Every resource opens at its original source",
    ],
    icon: "book",
    shot: "knowledge",
  },
  {
    slug: "ai-assistant",
    title: "AI Assistant",
    short: "Technical help that knows your setup.",
    description:
      "Ask about what to install first, whether your laptop can run something, or a terminal error. Answers use your active fields, hardware profile and local diagnostics as context. It is a helper inside the app, not an autonomous agent: it suggests, and you decide.",
    points: [
      "Context from your fields, hardware and diagnostics",
      "Works with Gemini or any OpenAI-compatible provider",
      "Your API key is stored encrypted on your PC",
      "Falls back to local guidance if no provider can be reached",
    ],
    icon: "bot",
    shot: "assistant",
    note: "Needs your own API key from an AI provider and an internet connection. Every other section works without one.",
  },
  {
    slug: "progress-tracking",
    title: "Progress Tracking",
    short: "Your progress stays on your computer.",
    description:
      "Module status, exercise ticks, your best quiz scores, project stages and study time are saved in a local database on your PC. See the last seven days at a glance, back everything up and restore it later.",
    points: [
      "Saved locally in a SQLite database on your PC",
      "Study time, completed modules and projects at a glance",
      "Backups that include learning progress, with restore",
      "Delete your personal data from Settings",
    ],
    icon: "trending",
    shot: "practice",
  },
  {
    slug: "reminders",
    title: "Reminders",
    short: "A nudge to keep going, only if you want one.",
    description:
      "Choose your study days and switch reminders on. DevLaunch then shows a Windows notification after a day of inactivity, with a button to snooze. It is off until you turn it on, respects quiet hours and stays silent if you keep ignoring it.",
    points: [
      "Off by default; you turn it on",
      "Study days of your choice",
      "After 24 hours without learning, snooze for 2 hours, quiet hours 22:00 to 08:00",
    ],
    icon: "bell",
    note: "Windows notifications are still being tested on real Windows machines.",
  },
];

/** The 14 sections of the desktop app, for the "also inside" list. */
export const otherSections = ["Overview", "Software Updates", "Activity History", "Settings"];
