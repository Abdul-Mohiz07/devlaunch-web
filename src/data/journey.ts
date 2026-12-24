export type JourneyStage = {
  key: "discover" | "install" | "learn" | "build";
  number: string;
  label: string;
  title: string;
  summary: string;
  bullets: string[];
  caption: string;
};

export const journeyStages: JourneyStage[] = [
  {
    key: "discover",
    number: "01",
    label: "Discover",
    title: "Choose a technical discipline and explore what it involves.",
    summary:
      "Open Field Explorer to browse the fields DevLaunch supports. Each field is explained in plain words so you can compare options without a background in IT.",
    bullets: [
      "Browse about 45 technical disciplines",
      "Read a beginner-friendly introduction to each field",
      "Use Career Switcher if you are moving from another career",
    ],
    caption: "Field Explorer · illustrative preview",
  },
  {
    key: "install",
    number: "02",
    label: "Install",
    title: "Discover relevant software, check hardware compatibility and install supported tools.",
    summary:
      "DevLaunch recommends tools for your discipline with a six-dimensional score. Check whether your PC can run each tool, then install supported software through reviewed recipes with your approval.",
    bullets: [
      "See explained recommendations, not a random list",
      "Check hardware compatibility before you download",
      "Approve each installation step yourself",
    ],
    caption: "Toolkits · illustrative preview",
  },
  {
    key: "learn",
    number: "03",
    label: "Learn",
    title: "Follow structured roadmaps and access useful resources.",
    summary:
      "Pick your discipline roadmap and move through its stages. Track your learning progress, and use the Knowledge Center and AI Assistant when you need help.",
    bullets: [
      "Structured stages with clear milestones",
      "Progress tracking across your roadmaps",
      "Curated resources and official documentation",
    ],
    caption: "Learning Roadmaps · illustrative preview",
  },
  {
    key: "build",
    number: "04",
    label: "Build",
    title: "Complete projects, track progress and develop a portfolio.",
    summary:
      "Apply what you learned in Project Lab. Complete practical projects, close your skill gaps and build evidence you can show to employers.",
    bullets: [
      "Practical project guidance",
      "Skill gap analysis against your target path",
      "A portfolio built from real work",
    ],
    caption: "Project Lab · illustrative preview",
  },
];
