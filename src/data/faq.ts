export type FaqItem = { q: string; a: string };

/**
 * Answers match the documented behaviour of DevLaunch.
 * No price, no invented statistics and no privacy guarantee that is not true.
 */
export const faqItems: FaqItem[] = [
  {
    q: "Is DevLaunch free?",
    a: "The distribution terms for DevLaunch are not published on this website yet, so this site does not claim a price. The download page shows the current release status, and the terms will be stated there when the stable release is published.",
  },
  {
    q: "Which operating systems are supported?",
    a: "DevLaunch is distributed as a Windows desktop application for Windows 10 and Windows 11 (64-bit / x64). Other operating systems are not supported by the current release.",
  },
  {
    q: "Does DevLaunch require Node.js?",
    a: "No. DevLaunch bundles its own Node.js runtime, so you do not need to install Node.js separately.",
  },
  {
    q: "Does it work offline?",
    a: "The desktop app runs locally with its bundled runtime. Online features need an internet connection: software downloads and updates, Knowledge Center resources, and the AI Assistant when it is connected to an AI provider. Local features such as your roadmaps, progress and saved preferences keep working without internet.",
  },
  {
    q: "Does it install software automatically?",
    a: "Only after you approve it. The Installation Center uses reviewed installation recipes, explains the steps and asks for your explicit approval before anything is installed. There are no silent background installs.",
  },
  {
    q: "Does it require an AI API key?",
    a: "Only the AI Assistant needs an AI provider API key, which you configure in Settings. The other DevLaunch sections work without an AI key. You also need an internet connection to use the AI Assistant.",
  },
  {
    q: "Does DevLaunch collect my personal data?",
    a: "DevLaunch stores your preferences, learning progress and feedback in a local SQLite database on your PC. This website does not receive data from the desktop app and loads no analytics scripts. When you use the AI Assistant or download software, the related requests go to the external service involved. Read the Privacy Policy for details.",
  },
  {
    q: "Can I use it with 8 GB RAM?",
    a: "For many beginner paths, yes. DevLaunch evaluates hardware compatibility for every recommended tool. Heavy local workloads, such as large local machine-learning models, can need more memory or a GPU. When a tool needs more than your PC has, DevLaunch says so and highlights lighter or cloud alternatives.",
  },
  {
    q: "How do I uninstall it?",
    a: "Open Windows Settings → Apps → Installed apps, find DevLaunch and select Uninstall. If you also want to delete your saved preferences, roadmaps and history, remove the local DevLaunch data folder shown in the app's Settings.",
  },
  {
    q: "Where can I get help if something goes wrong?",
    a: "Read the Troubleshooting guide first; it covers startup problems, missing runtimes, installation failures and PATH issues. If that does not solve it, use the Contact page. Only contact channels that are actually configured are shown there.",
  },
];
