export type FaqItem = { q: string; a: string };

/**
 * Every answer was checked against the desktop app (branch feature/learning-1.1.0)
 * or its repository documents. No price, no invented statistic and no privacy
 * promise that the app does not keep.
 */
export const faqItems: FaqItem[] = [
  {
    q: "What is DevLaunch?",
    a: "DevLaunch is a Windows desktop application that connects the steps a beginner normally handles in separate places: discovering technical fields and careers, seeing which software each field uses, checking whether your PC can run it, installing tools, following a structured learning path, practising with exercises and quizzes, building projects and tracking your progress. It covers 45 technical disciplines.",
  },
  {
    q: "Is DevLaunch free?",
    a: "No price or licence terms have been published yet, so this website does not claim that DevLaunch is free or paid. The source repository is public on GitHub. The terms will be stated on the download page when the first installer is released.",
  },
  {
    q: "Is it a website or a desktop application?",
    a: "A desktop application. You install it on Windows and it opens in its own window. This website only describes it and, once an installer exists, offers the download.",
  },
  {
    q: "Which operating systems are supported?",
    a: "Windows 10 and Windows 11, 64-bit. There are no Linux or macOS versions. DevLaunch bundles its own Node.js runtime, so you do not need to install Node.js yourself.",
  },
  {
    q: "Which technical fields are included?",
    a: "45 disciplines in six groups: Data and Artificial Intelligence; Software and Application Development; IT, Infrastructure and Cybersecurity; Electrical and Computer Engineering; Mechanical, Robotics and Automation; and Civil, Chemical and other engineering. The Disciplines page lists all of them. Four have the full-depth learning edition and 41 have a shorter compact edition.",
  },
  {
    q: "Does it install software automatically?",
    a: "Only after you approve it. In the Installation Center you prepare an installation, read the exact command DevLaunch will run, and approve it. Installations run through the Windows package manager (winget) in a queue you can cancel or retry. Some tools are cloud services that simply open in your browser.",
  },
  {
    q: "Does it work offline?",
    a: "Mostly. The field catalogue, software database, hardware evaluation, learning paths, Project Lab, diagnostics, backups and installation history work without internet. You need a connection to download software through winget, to open external learning resources and to use the AI Assistant.",
  },
  {
    q: "Where is my learning progress stored?",
    a: "On your own computer, in a local database in your Windows user profile (the DevLaunch folder inside your local app data). Module progress, exercise ticks, quiz scores, project stages, notes, bookmarks and study time are all saved there. You can create backups, restore them and delete your personal data from Settings. This website receives nothing from the app.",
  },
  {
    q: "Does it require an AI API key?",
    a: "Only the AI Assistant does. You bring your own key from Gemini or from an OpenAI-compatible provider and add it in Settings. It is stored encrypted on your PC and sent only to the provider you configured. Every other section works without a key. Without a reachable provider the assistant falls back to local guidance.",
  },
  {
    q: "How do reminders work?",
    a: "They are off until you turn them on. You pick your study days; after 24 hours without learning DevLaunch shows a Windows notification you can snooze for two hours. Reminders stay quiet from 22:00 to 08:00 and stop if you keep ignoring them. Windows notifications are still being tested on real Windows machines.",
  },
  {
    q: "Can beginners use it?",
    a: "Yes, that is who it is for. Every path starts at an Orientation level that assumes no experience, and a placement check lets you skip what you already know. Some fields are more demanding for newcomers than others, and the app says which.",
  },
  {
    q: "Can I use it with 8 GB of RAM?",
    a: "For many beginner paths, yes. DevLaunch checks hardware compatibility for every recommended tool. Heavy workloads such as large local machine-learning models can need more memory or a GPU, and DevLaunch then points to lighter or cloud alternatives.",
  },
  {
    q: "Has the learning content been reviewed?",
    a: "It is written and built into the app, but it has not yet been reviewed by professional instructors or tried by real learners, and engineering paths are waiting for subject-expert review. The numbers and the link checks are explained on the Learning content page.",
  },
  {
    q: "How do I download and install it?",
    a: "There is no public installer yet: it is still being validated on real Windows machines, and test builds are not offered. When a stable release is published, the Download page shows the button, file size and SHA-256 checksum. You then run the installer and open DevLaunch from its shortcut. The installer is currently unsigned, so Windows SmartScreen may warn you; continue only if the file came from this site and its checksum matches.",
  },
  {
    q: "How do I uninstall it?",
    a: "Open Windows Settings, then Apps, find DevLaunch and choose Uninstall. Your saved progress lives in the DevLaunch folder in your local app data; delete your data in the app's Settings first if you want it removed too.",
  },
];
