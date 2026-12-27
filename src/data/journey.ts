import type { ScreenshotKey } from "@/config/screenshots";

export type JourneyKey = "discover" | "prepare" | "install" | "learn" | "practice" | "build" | "track";

export type JourneyStage = {
  key: JourneyKey;
  number: string;
  label: string;
  title: string;
  summary: string;
  bullets: string[];
  shot: ScreenshotKey;
};

/** The seven connected stages: Discover, Prepare, Install, Learn, Practice, Build, Track. */
export const journeyStages: JourneyStage[] = [
  {
    key: "discover",
    number: "01",
    label: "Discover",
    title: "Find the technical field that fits you.",
    summary:
      "Open Field Explorer and compare 45 disciplines in plain language: what professionals do, which skills and languages they use, typical roles and how hard the field is for a beginner.",
    bullets: [
      "45 disciplines in six groups, from data and AI to civil and chemical engineering",
      "Roles, skills, languages and a recommended learning order for each",
      "Save the fields you are considering as active career paths",
    ],
    shot: "fields",
  },
  {
    key: "prepare",
    number: "02",
    label: "Prepare",
    title: "Learn what your field needs, and what your PC can handle.",
    summary:
      "Every discipline has a toolkit. Each tool explains why you need it, offers alternatives, including free and cloud ones, and checks your hardware before you download anything.",
    bullets: [
      "A hardware compatibility check for each recommended tool",
      "Free, open-source and cloud alternatives are labelled",
      "Environment Doctor looks for Python, Node.js, Git, PATH and winget",
    ],
    shot: "toolkits",
  },
  {
    key: "install",
    number: "03",
    label: "Install",
    title: "Install supported tools, one approved step at a time.",
    summary:
      "Prepare an installation and DevLaunch shows the exact command. Nothing runs until you approve it. Jobs go through the Windows package manager in a queue you can cancel or retry.",
    bullets: [
      "The command you see is the command that runs",
      "Explicit approval before every installation",
      "A history of what was installed and what failed",
    ],
    shot: "install",
  },
  {
    key: "learn",
    number: "04",
    label: "Learn",
    title: "Follow a structured path from Orientation to Expert.",
    summary:
      "Each discipline has a six-level learning path with modules, estimated hours and milestones. A placement check lets you skip what you already know.",
    bullets: [
      "Orientation, Beginner, Foundation, Intermediate, Advanced and Expert levels",
      "A forecast of how long a level takes at your weekly study goal",
      "Courses and books to go further",
    ],
    shot: "roadmap",
  },
  {
    key: "practice",
    number: "05",
    label: "Practice",
    title: "Do the exercises, then test yourself.",
    summary:
      "Lessons include hands-on exercises that tell you how you will know you are right, and a multiple-choice check. You need 70 percent and can repeat it as often as you like.",
    bullets: [
      "3,278 quiz questions and 1,637 practical exercises",
      "Hints on exercises, and your best quiz score is kept",
      "Study time is recorded so you can see your week",
    ],
    shot: "practice",
  },
  {
    key: "build",
    number: "06",
    label: "Build",
    title: "Finish projects you can show to others.",
    summary:
      "Project Lab breaks a project into milestones with a testing checklist and the skills it trains. Link your own GitHub repository and keep notes as you go.",
    bullets: [
      "239 projects across the 45 disciplines",
      "Each project is marked with a level, such as Beginner",
      "A status for every project, starting at Not Started",
    ],
    shot: "projects",
  },
  {
    key: "track",
    number: "07",
    label: "Track",
    title: "See your progress, saved on your own computer.",
    summary:
      "The Overview shows toolkit readiness, hardware health, your installation queue and roadmap progress. Everything is stored locally, and you can switch on reminders when you want a nudge.",
    bullets: [
      "Progress saved in a local database on your PC",
      "Backups and restore, and deletion of your personal data",
      "Opt-in reminders after 24 hours without learning",
    ],
    shot: "overview",
  },
];

/** The eight steps of "How it works", each tied to a part of the app. */
export const howSteps = [
  { title: "Choose a technical field", where: "Field Explorer", text: "Compare 45 disciplines and pick the one that interests you." },
  { title: "Understand your career path", where: "Career Pathways", text: "See typical roles, skills and a recommended learning order, then save your path." },
  { title: "Check your computer's readiness", where: "Toolkits and Environment Doctor", text: "Find out which tools your hardware can run and what is missing on your PC." },
  { title: "Install the necessary software", where: "Installation Center", text: "Review each command, approve it and let the queue do the work." },
  { title: "Follow your learning roadmap", where: "Learning Roadmaps", text: "Work through six levels, from Orientation to Expert." },
  { title: "Complete practical exercises", where: "Lessons", text: "Practise in every module, then check yourself with a short quiz." },
  { title: "Build portfolio projects", where: "Project Lab", text: "Finish milestones, link your repository and keep notes." },
  { title: "Track your progress", where: "Overview and Progress", text: "See what you finished and what is next, stored locally on your PC." },
] as const;
