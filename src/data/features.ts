import { appScreenshots } from "@/config/screenshots";

export type FeatureIcon =
  | "compass"
  | "sparkles"
  | "cpu"
  | "package"
  | "stethoscope"
  | "route"
  | "flask"
  | "book"
  | "bot"
  | "trending";

export type FeatureVisual =
  | "explorer"
  | "scoring"
  | "hardware"
  | "install"
  | "doctor"
  | "roadmap"
  | "projects"
  | "knowledge"
  | "assistant"
  | "progress";

export type Feature = {
  slug: string;
  title: string;
  short: string;
  description: string;
  points: string[];
  icon: FeatureIcon;
  visual: FeatureVisual;
  accent: "brand" | "sky" | "violet";
  /** Layout weight in the bento grid. */
  span?: "wide" | "normal";
  /** Real app screenshot, when one exists for this feature. */
  screenshot?: { readonly src: string; readonly alt: string };
};

export const features: Feature[] = [
  {
    slug: "explore-disciplines",
    title: "Explore Technical Disciplines",
    short: "Find the field that fits you.",
    description:
      "Browse the technical fields DevLaunch supports and learn what each one involves before you commit your time. Field Explorer and Career Switcher help beginners and career changers compare paths and pick a direction.",
    points: [
      "About 45 technical disciplines across computing and engineering",
      "Plain-language explanations of what each field involves",
      "Career Switcher for people moving from another role",
    ],
    icon: "compass",
    visual: "explorer",
    accent: "brand",
    span: "wide",
  },
  {
    slug: "tool-recommendations",
    title: "Smart Tool Recommendations",
    short: "Know which tools are worth your time.",
    description:
      "DevLaunch scores software against six dimensions and turns that score into a short, explained list. Recommendations consider career relevance, hardware compatibility, your preferences, your experience level and learning value.",
    points: [
      "Six-dimensional recommendation scoring",
      "Recommendations explained in beginner-friendly words",
      "Toolkits group the right tools for your path",
    ],
    icon: "sparkles",
    visual: "scoring",
    accent: "violet",
    span: "wide",
    screenshot: appScreenshots.toolkits,
  },
  {
    slug: "hardware-compatibility",
    title: "Hardware Compatibility",
    short: "Check before you install.",
    description:
      "See whether your computer can reasonably run a tool before you download a large installer. When a tool needs more memory, a GPU or a newer CPU than your PC has, DevLaunch says so and points to a lighter or cloud alternative.",
    points: [
      "Compatibility evaluation against your hardware",
      "Clear guidance when a tool is heavy for your PC",
      "Lightweight and cloud options for low-spec machines",
    ],
    icon: "cpu",
    visual: "hardware",
    accent: "sky",
  },
  {
    slug: "installation-center",
    title: "Installation Center",
    short: "Install with reviewed steps.",
    description:
      "Install supported software through reviewed installation recipes. DevLaunch explains each step and asks for your explicit approval before anything is installed — there are no silent background installs.",
    points: [
      "Reviewed installation recipes",
      "Explicit approval before every installation",
      "Clear explanations instead of a wall of instructions",
    ],
    icon: "package",
    visual: "install",
    accent: "brand",
  },
  {
    slug: "environment-doctor",
    title: "Environment Doctor",
    short: "Spot setup problems early.",
    description:
      "Identify missing dependencies and development environment problems in one place. Environment Doctor checks the setup your tools depend on so you can fix problems before they block your learning.",
    points: [
      "Missing dependency checks",
      "Environment problem detection",
      "Beginner-friendly explanations of what is wrong",
    ],
    icon: "stethoscope",
    visual: "doctor",
    accent: "sky",
  },
  {
    slug: "learning-roadmaps",
    title: "Learning Roadmaps",
    short: "Follow structured stages.",
    description:
      "Follow a structured learning roadmap for your discipline. Each roadmap is divided into stages, and DevLaunch tracks your progress as you complete them so you always know what comes next.",
    points: [
      "Structured learning stages",
      "Learning progress tracking",
      "A clear next step instead of an endless list of links",
    ],
    icon: "route",
    visual: "roadmap",
    accent: "violet",
    screenshot: appScreenshots.roadmaps,
  },
  {
    slug: "project-lab",
    title: "Project Lab",
    short: "Turn knowledge into proof.",
    description:
      "Project Lab gives you practical project guidance so you can apply what you learned and start a portfolio. Stop collecting tutorials and start building things you can show.",
    points: [
      "Practical project guidance",
      "Projects matched to your learning stage",
      "A path from knowledge to a portfolio",
    ],
    icon: "flask",
    visual: "projects",
    accent: "brand",
  },
  {
    slug: "knowledge-center",
    title: "Knowledge Center",
    short: "Find trustworthy resources.",
    description:
      "Discover learning resources and official documentation for your tools in one place. No more guessing which link is current or which tutorial is worth your evening.",
    points: [
      "Curated learning resources",
      "Links to official documentation",
      "Organised around your chosen discipline",
    ],
    icon: "book",
    visual: "knowledge",
    accent: "sky",
  },
  {
    slug: "ai-assistant",
    title: "AI Assistant",
    short: "Get help when you are stuck.",
    description:
      "Ask technical questions and get assistance with your learning inside DevLaunch. The AI Assistant connects to an AI provider API that you configure in Settings, so you stay in control of your key and your data.",
    points: [
      "Technical question and learning assistance",
      "Uses an AI provider API key that you configure",
      "Optional: the rest of DevLaunch works without it",
    ],
    icon: "bot",
    visual: "assistant",
    accent: "violet",
  },
  {
    slug: "career-progress",
    title: "Career Progress",
    short: "See how far you have come.",
    description:
      "Understand your current learning progress and identify your skill gaps. DevLaunch shows what you have completed, what is still missing for your target path, and the next steps to close the gap.",
    points: [
      "Learning progress overview",
      "Skill gap analysis against your target path",
      "Clear next steps",
    ],
    icon: "trending",
    visual: "progress",
    accent: "brand",
  },
];

export const secondarySections = [
  "Environment Manager",
  "Software Updates",
  "Activity History",
  "Settings",
];
