/**
 * The 45 disciplines of the DevLaunch desktop app.
 * Generated from the desktop repository (apps/server/src/db/seedFields.ts for the
 * field facts, docs/curriculum/CATALOGUE.md for module, project, question and
 * exercise counts). Commit 8163265 of feature/learning-1.1.0. Do not edit by hand:
 * re-run the generator when the desktop catalogue changes.
 */
export type DisciplineGroup =
  | "Data & Artificial Intelligence"
  | "Software & Application Development"
  | "IT, Infrastructure & Cybersecurity"
  | "Electrical & Computer Engineering"
  | "Mechanical, Robotics & Automation"
  | "Civil, Chemical & Other Engineering";

export type Edition = "full" | "compact";
export type Difficulty = "low" | "moderate" | "high";

export type Discipline = {
  slug: string;
  name: string;
  group: DisciplineGroup;
  summary: string;
  skills: string[];
  languages: string[];
  careers: string[];
  difficulty: Difficulty;
  modules: number;
  projects: number;
  questions: number;
  exercises: number;
  edition: Edition;
};

export const disciplineGroups: DisciplineGroup[] = [
  "Data & Artificial Intelligence",
  "Software & Application Development",
  "IT, Infrastructure & Cybersecurity",
  "Electrical & Computer Engineering",
  "Mechanical, Robotics & Automation",
  "Civil, Chemical & Other Engineering",
];

export const disciplines: Discipline[] = [
  {
    "slug": "artificial-intelligence",
    "name": "Artificial Intelligence",
    "group": "Data & Artificial Intelligence",
    "summary": "Design intelligent systems capable of reasoning, perception, planning, and autonomous decision-making.",
    "skills": [
      "Python",
      "Machine Learning",
      "LLM APIs & Prompt Engineering",
      "Vector Databases"
    ],
    "languages": [
      "Python",
      "TypeScript",
      "C++"
    ],
    "careers": [
      "AI Engineer",
      "Applied AI Specialist",
      "AI Solutions Architect"
    ],
    "difficulty": "high",
    "modules": 25,
    "projects": 10,
    "questions": 125,
    "exercises": 77,
    "edition": "compact"
  },
  {
    "slug": "big-data",
    "name": "Big Data",
    "group": "Data & Artificial Intelligence",
    "summary": "Process and analyze massive datasets across distributed clusters.",
    "skills": [
      "Distributed Systems",
      "Apache Spark",
      "SQL",
      "Parquet/Iceberg"
    ],
    "languages": [
      "Python",
      "SQL",
      "Scala"
    ],
    "careers": [
      "Big Data Engineer",
      "Distributed Data Architect"
    ],
    "difficulty": "high",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "computer-vision",
    "name": "Computer Vision",
    "group": "Data & Artificial Intelligence",
    "summary": "Enable computers to interpret and process visual information from images and video streams.",
    "skills": [
      "OpenCV",
      "PyTorch",
      "Image Processing",
      "CNN Architectures"
    ],
    "languages": [
      "Python",
      "C++"
    ],
    "careers": [
      "Computer Vision Engineer",
      "Perception Engineer",
      "Imaging Software Developer"
    ],
    "difficulty": "high",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "data-analytics",
    "name": "Data Analytics",
    "group": "Data & Artificial Intelligence",
    "summary": "Analyze historical business data, build dashboards, and answer operational questions with SQL and BI tools.",
    "skills": [
      "SQL",
      "Excel / Spreadsheets",
      "Power BI / Tableau",
      "Data Cleaning"
    ],
    "languages": [
      "SQL",
      "Python",
      "DAX"
    ],
    "careers": [
      "Data Analyst",
      "Business Intelligence Analyst",
      "Operations Analyst"
    ],
    "difficulty": "low",
    "modules": 24,
    "projects": 9,
    "questions": 114,
    "exercises": 89,
    "edition": "compact"
  },
  {
    "slug": "data-engineering",
    "name": "Data Engineering",
    "group": "Data & Artificial Intelligence",
    "summary": "Build reliable ETL/ELT pipelines, data warehouses, and streaming ingestion systems.",
    "skills": [
      "Python",
      "SQL",
      "PostgreSQL",
      "Docker"
    ],
    "languages": [
      "Python",
      "SQL"
    ],
    "careers": [
      "Data Engineer",
      "Analytics Engineer",
      "ETL Developer"
    ],
    "difficulty": "moderate",
    "modules": 18,
    "projects": 5,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "data-science",
    "name": "Data Science",
    "group": "Data & Artificial Intelligence",
    "summary": "Extract actionable insights from structured and unstructured data using statistics, programming, and machine learning.",
    "skills": [
      "Python",
      "SQL",
      "Statistics & Probability",
      "Data Visualization"
    ],
    "languages": [
      "Python",
      "SQL",
      "R"
    ],
    "careers": [
      "Data Scientist",
      "Quantitative Analyst",
      "Applied Research Analyst"
    ],
    "difficulty": "moderate",
    "modules": 27,
    "projects": 11,
    "questions": 127,
    "exercises": 85,
    "edition": "full"
  },
  {
    "slug": "deep-learning",
    "name": "Deep Learning",
    "group": "Data & Artificial Intelligence",
    "summary": "Train multi-layer neural networks for vision, speech, sequence modeling, and generative tasks.",
    "skills": [
      "PyTorch",
      "CUDA Basics",
      "Neural Architectures",
      "Calculus & Linear Algebra"
    ],
    "languages": [
      "Python",
      "C++"
    ],
    "careers": [
      "Deep Learning Engineer",
      "Research Engineer",
      "Neural Network Specialist"
    ],
    "difficulty": "high",
    "modules": 21,
    "projects": 7,
    "questions": 87,
    "exercises": 61,
    "edition": "compact"
  },
  {
    "slug": "generative-ai",
    "name": "Generative AI",
    "group": "Data & Artificial Intelligence",
    "summary": "Build applications powered by large language models, multimodal models, RAG, and agentic workflows.",
    "skills": [
      "LLM APIs",
      "Python / TypeScript",
      "Vector Search",
      "Evaluation Harnesses"
    ],
    "languages": [
      "Python",
      "TypeScript"
    ],
    "careers": [
      "Generative AI Engineer",
      "AI Application Developer",
      "LLM Ops Engineer"
    ],
    "difficulty": "moderate",
    "modules": 18,
    "projects": 2,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "machine-learning",
    "name": "Machine Learning",
    "group": "Data & Artificial Intelligence",
    "summary": "Build, train, evaluate, and productionize statistical models that learn patterns from data.",
    "skills": [
      "Python",
      "Linear Algebra",
      "Scikit-learn",
      "Model Evaluation"
    ],
    "languages": [
      "Python",
      "SQL",
      "C++"
    ],
    "careers": [
      "Machine Learning Engineer",
      "Applied ML Scientist",
      "MLOps Engineer"
    ],
    "difficulty": "high",
    "modules": 25,
    "projects": 11,
    "questions": 125,
    "exercises": 97,
    "edition": "compact"
  },
  {
    "slug": "natural-language-processing",
    "name": "Natural Language Processing",
    "group": "Data & Artificial Intelligence",
    "summary": "Process, understand, and generate human language using linguistic models and transformers.",
    "skills": [
      "Python",
      "Transformers",
      "Tokenization",
      "Embeddings"
    ],
    "languages": [
      "Python"
    ],
    "careers": [
      "NLP Engineer",
      "Computational Linguist",
      "Search & Relevance Engineer"
    ],
    "difficulty": "high",
    "modules": 18,
    "projects": 2,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "backend-development",
    "name": "Backend Development",
    "group": "Software & Application Development",
    "summary": "Design server-side APIs, business logic, authentication, databases, and distributed services.",
    "skills": [
      "Node.js / Python / Go",
      "PostgreSQL",
      "REST APIs",
      "Authentication"
    ],
    "languages": [
      "TypeScript",
      "Python",
      "SQL"
    ],
    "careers": [
      "Backend Engineer",
      "API Developer",
      "Platform Engineer"
    ],
    "difficulty": "moderate",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "blockchain",
    "name": "Blockchain",
    "group": "Software & Application Development",
    "summary": "Develop decentralized protocols, smart contracts, and cryptographic verification systems.",
    "skills": [
      "Cryptography Basics",
      "Solidity / Rust",
      "Smart Contract Testing",
      "TypeScript"
    ],
    "languages": [
      "Solidity",
      "TypeScript",
      "Rust"
    ],
    "careers": [
      "Smart Contract Developer",
      "Blockchain Engineer",
      "Protocol Auditor"
    ],
    "difficulty": "high",
    "modules": 18,
    "projects": 4,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "frontend-development",
    "name": "Frontend Development",
    "group": "Software & Application Development",
    "summary": "Craft fast, accessible, interactive user interfaces in the browser.",
    "skills": [
      "TypeScript",
      "React / Next.js",
      "CSS / Tailwind",
      "Accessibility (a11y)"
    ],
    "languages": [
      "TypeScript",
      "JavaScript",
      "CSS"
    ],
    "careers": [
      "Frontend Engineer",
      "UI Engineer",
      "Design Systems Engineer"
    ],
    "difficulty": "low",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "full-stack-development",
    "name": "Full Stack Development",
    "group": "Software & Application Development",
    "summary": "Deliver end-to-end web products spanning UI, APIs, databases, and deployment.",
    "skills": [
      "TypeScript",
      "React",
      "Node.js / FastAPI",
      "PostgreSQL"
    ],
    "languages": [
      "TypeScript",
      "JavaScript",
      "SQL"
    ],
    "careers": [
      "Full Stack Engineer",
      "Product Engineer",
      "Software Developer"
    ],
    "difficulty": "moderate",
    "modules": 18,
    "projects": 4,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "game-development",
    "name": "Game Development",
    "group": "Software & Application Development",
    "summary": "Create interactive 2D and 3D games combining physics, rendering, audio, and gameplay logic.",
    "skills": [
      "Game Engines (Godot/Unity)",
      "C# / GDScript / C++",
      "Linear Algebra",
      "3D/2D Assets"
    ],
    "languages": [
      "C#",
      "C++",
      "GDScript"
    ],
    "careers": [
      "Gameplay Programmer",
      "Game Developer",
      "Technical Artist"
    ],
    "difficulty": "moderate",
    "modules": 18,
    "projects": 4,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "mobile-development",
    "name": "Mobile Development",
    "group": "Software & Application Development",
    "summary": "Build native and cross-platform applications for Android and iOS devices.",
    "skills": [
      "Flutter / React Native / Kotlin",
      "State Management",
      "REST APIs",
      "Mobile Emulators"
    ],
    "languages": [
      "Dart",
      "TypeScript",
      "Kotlin"
    ],
    "careers": [
      "Mobile App Developer",
      "Android Developer",
      "Flutter Developer"
    ],
    "difficulty": "moderate",
    "modules": 18,
    "projects": 4,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "qa-testing",
    "name": "Quality Assurance and Testing",
    "group": "Software & Application Development",
    "summary": "Ensure software reliability through automated end-to-end, API, and performance testing.",
    "skills": [
      "Test Automation",
      "Playwright / Selenium",
      "API Testing",
      "CI Integration"
    ],
    "languages": [
      "TypeScript",
      "Python"
    ],
    "careers": [
      "QA Automation Engineer",
      "SDET",
      "Quality Engineer"
    ],
    "difficulty": "low",
    "modules": 18,
    "projects": 4,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "software-engineering",
    "name": "Software Engineering",
    "group": "Software & Application Development",
    "summary": "Apply engineering principles to design, build, test, and maintain reliable software systems.",
    "skills": [
      "Data Structures & Algorithms",
      "System Design",
      "Testing",
      "Git Workflows"
    ],
    "languages": [
      "Python",
      "TypeScript",
      "Java"
    ],
    "careers": [
      "Software Engineer",
      "Systems Developer",
      "Technical Lead"
    ],
    "difficulty": "moderate",
    "modules": 25,
    "projects": 9,
    "questions": 119,
    "exercises": 72,
    "edition": "compact"
  },
  {
    "slug": "ui-ux-design",
    "name": "UI/UX Design",
    "group": "Software & Application Development",
    "summary": "Design intuitive, accessible, and visually cohesive digital product experiences.",
    "skills": [
      "Wireframing",
      "Figma",
      "Design Systems",
      "Typography & Color"
    ],
    "languages": [
      "HTML/CSS (helpful)"
    ],
    "careers": [
      "UI/UX Designer",
      "Product Designer",
      "Design Systems Designer"
    ],
    "difficulty": "low",
    "modules": 18,
    "projects": 4,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "web-development",
    "name": "Web Development",
    "group": "Software & Application Development",
    "summary": "Build modern websites and web applications using HTML, CSS, JavaScript, and backend services.",
    "skills": [
      "HTML/CSS",
      "JavaScript/TypeScript",
      "Git",
      "HTTP & REST APIs"
    ],
    "languages": [
      "JavaScript",
      "TypeScript",
      "HTML/CSS"
    ],
    "careers": [
      "Web Developer",
      "Frontend Developer",
      "Full Stack Developer"
    ],
    "difficulty": "low",
    "modules": 25,
    "projects": 11,
    "questions": 125,
    "exercises": 82,
    "edition": "full"
  },
  {
    "slug": "cloud-computing",
    "name": "Cloud Computing",
    "group": "IT, Infrastructure & Cybersecurity",
    "summary": "Architect, deploy, and manage scalable applications and infrastructure on cloud platforms.",
    "skills": [
      "Cloud Architecture",
      "IAM & Security",
      "Networking",
      "Terraform"
    ],
    "languages": [
      "Python",
      "TypeScript",
      "Bash"
    ],
    "careers": [
      "Cloud Engineer",
      "Cloud Architect",
      "Cloud Security Specialist"
    ],
    "difficulty": "moderate",
    "modules": 18,
    "projects": 4,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "cybersecurity",
    "name": "Cybersecurity",
    "group": "IT, Infrastructure & Cybersecurity",
    "summary": "Protect networks, systems, applications, and data from unauthorized access and cyber threats.",
    "skills": [
      "Networking (TCP/IP)",
      "Linux Administration",
      "Packet Analysis",
      "Vulnerability Assessment"
    ],
    "languages": [
      "Python",
      "Bash",
      "PowerShell"
    ],
    "careers": [
      "Security Analyst",
      "SOC Analyst",
      "Security Engineer"
    ],
    "difficulty": "moderate",
    "modules": 25,
    "projects": 11,
    "questions": 125,
    "exercises": 75,
    "edition": "compact"
  },
  {
    "slug": "database-administration",
    "name": "Database Administration",
    "group": "IT, Infrastructure & Cybersecurity",
    "summary": "Administer, tune, back up, and secure relational and NoSQL database systems.",
    "skills": [
      "SQL",
      "PostgreSQL",
      "Indexing & Query Plans",
      "Backup & Recovery"
    ],
    "languages": [
      "SQL",
      "PL/pgSQL",
      "Python"
    ],
    "careers": [
      "Database Administrator (DBA)",
      "Database Reliability Engineer",
      "Data Architect"
    ],
    "difficulty": "moderate",
    "modules": 18,
    "projects": 4,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "devops",
    "name": "DevOps",
    "group": "IT, Infrastructure & Cybersecurity",
    "summary": "Automate software delivery, infrastructure provisioning, monitoring, and reliability engineering.",
    "skills": [
      "Linux",
      "Docker",
      "CI/CD",
      "Terraform"
    ],
    "languages": [
      "Bash",
      "Python",
      "YAML"
    ],
    "careers": [
      "DevOps Engineer",
      "Site Reliability Engineer (SRE)",
      "Release Engineer"
    ],
    "difficulty": "high",
    "modules": 25,
    "projects": 11,
    "questions": 125,
    "exercises": 83,
    "edition": "full"
  },
  {
    "slug": "digital-forensics",
    "name": "Digital Forensics",
    "group": "IT, Infrastructure & Cybersecurity",
    "summary": "Acquire, preserve, and analyze digital evidence from disks, memory, and network logs.",
    "skills": [
      "File Systems",
      "Memory Analysis",
      "Log Correlation",
      "Chain of Custody"
    ],
    "languages": [
      "Python",
      "PowerShell",
      "Bash"
    ],
    "careers": [
      "Digital Forensics Analyst",
      "DFIR Specialist",
      "Threat Investigator"
    ],
    "difficulty": "high",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "ethical-hacking",
    "name": "Ethical Hacking",
    "group": "IT, Infrastructure & Cybersecurity",
    "summary": "Perform authorized penetration testing to uncover and remediate security weaknesses before attackers do.",
    "skills": [
      "Web Security (OWASP)",
      "Nmap",
      "Burp Suite",
      "Linux CLI"
    ],
    "languages": [
      "Python",
      "Bash",
      "JavaScript"
    ],
    "careers": [
      "Penetration Tester",
      "Application Security Engineer",
      "Red Team Operator"
    ],
    "difficulty": "high",
    "modules": 19,
    "projects": 4,
    "questions": 57,
    "exercises": 19,
    "edition": "compact"
  },
  {
    "slug": "it-support",
    "name": "IT Support",
    "group": "IT, Infrastructure & Cybersecurity",
    "summary": "Diagnose hardware, OS, software, and connectivity issues for users and organizations.",
    "skills": [
      "OS Troubleshooting",
      "Hardware Diagnostics",
      "Networking Basics",
      "Scripting"
    ],
    "languages": [
      "PowerShell",
      "Bash"
    ],
    "careers": [
      "IT Support Specialist",
      "Desktop Support Technician",
      "Junior SysAdmin"
    ],
    "difficulty": "low",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "networking",
    "name": "Networking",
    "group": "IT, Infrastructure & Cybersecurity",
    "summary": "Design, configure, and troubleshoot computer networks, routing, switching, and protocols.",
    "skills": [
      "TCP/IP",
      "Subnetting",
      "Routing & Switching",
      "Wireshark"
    ],
    "languages": [
      "Python",
      "Bash"
    ],
    "careers": [
      "Network Engineer",
      "Network Administrator",
      "NetOps Engineer"
    ],
    "difficulty": "moderate",
    "modules": 25,
    "projects": 11,
    "questions": 125,
    "exercises": 85,
    "edition": "full"
  },
  {
    "slug": "systems-administration",
    "name": "Systems Administration",
    "group": "IT, Infrastructure & Cybersecurity",
    "summary": "Manage servers, operating systems, identity directories, backups, and enterprise infrastructure.",
    "skills": [
      "Windows Server / Linux",
      "PowerShell / Bash",
      "Virtualization",
      "Networking"
    ],
    "languages": [
      "PowerShell",
      "Bash",
      "Python"
    ],
    "careers": [
      "Systems Administrator",
      "Infrastructure Engineer",
      "Linux Admin"
    ],
    "difficulty": "moderate",
    "modules": 18,
    "projects": 4,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "computer-engineering",
    "name": "Computer Engineering",
    "group": "Electrical & Computer Engineering",
    "summary": "Bridge hardware architecture and systems software, from digital logic to operating systems.",
    "skills": [
      "C / C++",
      "Digital Logic",
      "Computer Architecture",
      "Linux"
    ],
    "languages": [
      "C",
      "C++",
      "Python"
    ],
    "careers": [
      "Computer Engineer",
      "Hardware/Software Engineer",
      "Systems Architect"
    ],
    "difficulty": "high",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "electrical-engineering",
    "name": "Electrical Engineering",
    "group": "Electrical & Computer Engineering",
    "summary": "Design, simulate, and analyze electrical circuits, power systems, signal processing, and control hardware.",
    "skills": [
      "Circuit Analysis",
      "SPICE Simulation",
      "PCB Design (KiCad)",
      "Signal Processing"
    ],
    "languages": [
      "Python",
      "C",
      "MATLAB/Octave"
    ],
    "careers": [
      "Electrical Engineer",
      "Hardware Design Engineer",
      "Power Systems Engineer"
    ],
    "difficulty": "high",
    "modules": 25,
    "projects": 10,
    "questions": 119,
    "exercises": 91,
    "edition": "compact"
  },
  {
    "slug": "electronics-engineering",
    "name": "Electronics Engineering",
    "group": "Electrical & Computer Engineering",
    "summary": "Develop analog and digital electronic circuits, semiconductor interfaces, and printed circuit boards.",
    "skills": [
      "Schematic Capture",
      "PCB Layout (KiCad)",
      "Analog/Digital Circuits",
      "Oscilloscope Debugging"
    ],
    "languages": [
      "C",
      "Verilog",
      "Python"
    ],
    "careers": [
      "Electronics Engineer",
      "PCB Layout Engineer",
      "Hardware Test Engineer"
    ],
    "difficulty": "high",
    "modules": 19,
    "projects": 4,
    "questions": 57,
    "exercises": 19,
    "edition": "compact"
  },
  {
    "slug": "embedded-systems",
    "name": "Embedded Systems",
    "group": "Electrical & Computer Engineering",
    "summary": "Write low-level firmware and real-time software for microcontrollers and resource-constrained hardware.",
    "skills": [
      "C / C++",
      "PlatformIO / VS Code",
      "MCU Peripherals (SPI/I2C/UART)",
      "RTOS"
    ],
    "languages": [
      "C",
      "C++",
      "Rust"
    ],
    "careers": [
      "Embedded Software Engineer",
      "Firmware Engineer",
      "IoT Firmware Developer"
    ],
    "difficulty": "high",
    "modules": 18,
    "projects": 4,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "internet-of-things",
    "name": "Internet of Things",
    "group": "Electrical & Computer Engineering",
    "summary": "Connect physical sensors and microcontrollers to cloud backends, telemetry dashboards, and edge logic.",
    "skills": [
      "Embedded C++ / MicroPython",
      "MQTT & HTTP",
      "Python / Node.js",
      "PostgreSQL"
    ],
    "languages": [
      "C++",
      "Python",
      "TypeScript"
    ],
    "careers": [
      "IoT Engineer",
      "Edge Systems Developer",
      "Connected Devices Engineer"
    ],
    "difficulty": "moderate",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "telecommunications",
    "name": "Telecommunications",
    "group": "Electrical & Computer Engineering",
    "summary": "Engineer wireless, optical, and IP communication networks and signal transmission systems.",
    "skills": [
      "Signals & Systems",
      "Python / Octave",
      "RF Basics",
      "Wireshark"
    ],
    "languages": [
      "Python",
      "C",
      "MATLAB/Octave"
    ],
    "careers": [
      "Telecommunications Engineer",
      "RF Engineer",
      "Network Architect"
    ],
    "difficulty": "high",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "aerospace-engineering",
    "name": "Aerospace Engineering",
    "group": "Mechanical, Robotics & Automation",
    "summary": "Design and simulate aircraft, spacecraft, propulsion, aerodynamics, and flight control systems.",
    "skills": [
      "Fluid Dynamics",
      "CAD",
      "Python / Octave",
      "Control Systems"
    ],
    "languages": [
      "Python",
      "C++",
      "MATLAB/Octave"
    ],
    "careers": [
      "Aerospace Engineer",
      "Flight Software Engineer",
      "Propulsion Analyst"
    ],
    "difficulty": "high",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "automation",
    "name": "Automation",
    "group": "Mechanical, Robotics & Automation",
    "summary": "Design industrial control loops, PLC logic, SCADA monitoring, and automated test rigs.",
    "skills": [
      "Control Logic",
      "Python",
      "Industrial Protocols",
      "Electronics"
    ],
    "languages": [
      "Python",
      "Structured Text",
      "C"
    ],
    "careers": [
      "Automation Engineer",
      "Controls Engineer",
      "Test Systems Engineer"
    ],
    "difficulty": "moderate",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "mechanical-engineering",
    "name": "Mechanical Engineering",
    "group": "Mechanical, Robotics & Automation",
    "summary": "Design mechanical systems, CAD assemblies, thermal/structural simulations, and manufacturing workflows.",
    "skills": [
      "3D CAD (FreeCAD/Fusion)",
      "Statics & Dynamics",
      "FEA Basics",
      "Technical Drawing"
    ],
    "languages": [
      "Python",
      "MATLAB/Octave"
    ],
    "careers": [
      "Mechanical Design Engineer",
      "CAD Engineer",
      "Manufacturing Engineer"
    ],
    "difficulty": "moderate",
    "modules": 25,
    "projects": 11,
    "questions": 125,
    "exercises": 98,
    "edition": "compact"
  },
  {
    "slug": "mechatronics",
    "name": "Mechatronics",
    "group": "Mechanical, Robotics & Automation",
    "summary": "Integrate mechanical systems, electronics, control theory, and embedded software into smart machines.",
    "skills": [
      "CAD",
      "Circuit Design",
      "Embedded C/C++",
      "Control Systems"
    ],
    "languages": [
      "C",
      "C++",
      "Python"
    ],
    "careers": [
      "Mechatronics Engineer",
      "Automation Engineer",
      "Electromechanical Designer"
    ],
    "difficulty": "high",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "robotics",
    "name": "Robotics",
    "group": "Mechanical, Robotics & Automation",
    "summary": "Build autonomous physical systems combining kinematics, perception, planning, and embedded control.",
    "skills": [
      "C++",
      "Python",
      "Linux",
      "Kinematics"
    ],
    "languages": [
      "C++",
      "Python"
    ],
    "careers": [
      "Robotics Engineer",
      "Control Systems Engineer",
      "Perception Engineer"
    ],
    "difficulty": "high",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "biomedical-engineering",
    "name": "Biomedical Engineering",
    "group": "Civil, Chemical & Other Engineering",
    "summary": "Apply engineering and data analysis to medical devices, biosignals, and healthcare technologies.",
    "skills": [
      "Signal Processing",
      "Python",
      "Embedded Sensors",
      "Statistics"
    ],
    "languages": [
      "Python",
      "C",
      "MATLAB/Octave"
    ],
    "careers": [
      "Biomedical Engineer",
      "Clinical Systems Engineer",
      "Medical Device R&D"
    ],
    "difficulty": "high",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "chemical-engineering",
    "name": "Chemical Engineering",
    "group": "Civil, Chemical & Other Engineering",
    "summary": "Model chemical processes, thermodynamics, reaction kinetics, and plant scale-up workflows.",
    "skills": [
      "Thermodynamics",
      "Process Simulation",
      "Python / SciPy",
      "Numerical Methods"
    ],
    "languages": [
      "Python",
      "MATLAB/Octave"
    ],
    "careers": [
      "Process Engineer",
      "Chemical Engineer",
      "Simulation Specialist"
    ],
    "difficulty": "high",
    "modules": 18,
    "projects": 2,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "civil-engineering",
    "name": "Civil Engineering",
    "group": "Civil, Chemical & Other Engineering",
    "summary": "Plan, analyze, and design structural, transportation, geotechnical, and water infrastructure.",
    "skills": [
      "2D/3D Drafting (LibreCAD/FreeCAD)",
      "Structural Analysis",
      "GIS (QGIS)",
      "Excel / Python"
    ],
    "languages": [
      "Python",
      "SQL"
    ],
    "careers": [
      "Structural Engineer",
      "Civil Design Engineer",
      "GIS Analyst"
    ],
    "difficulty": "moderate",
    "modules": 23,
    "projects": 10,
    "questions": 103,
    "exercises": 64,
    "edition": "compact"
  },
  {
    "slug": "environmental-engineering",
    "name": "Environmental Engineering",
    "group": "Civil, Chemical & Other Engineering",
    "summary": "Design sustainable water, air, waste, and climate monitoring engineering solutions.",
    "skills": [
      "QGIS / Spatial Analysis",
      "Python",
      "Statistics",
      "Environmental Modeling"
    ],
    "languages": [
      "Python",
      "R",
      "SQL"
    ],
    "careers": [
      "Environmental Engineer",
      "Hydrology Analyst",
      "Sustainability Systems Engineer"
    ],
    "difficulty": "moderate",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  },
  {
    "slug": "industrial-engineering",
    "name": "Industrial Engineering",
    "group": "Civil, Chemical & Other Engineering",
    "summary": "Optimize complex manufacturing, logistics, and operational processes using data and simulation.",
    "skills": [
      "Optimization",
      "Statistics",
      "Python / SQL",
      "Process Simulation"
    ],
    "languages": [
      "Python",
      "SQL",
      "R"
    ],
    "careers": [
      "Industrial Engineer",
      "Operations Research Analyst",
      "Process Improvement Engineer"
    ],
    "difficulty": "moderate",
    "modules": 18,
    "projects": 3,
    "questions": 54,
    "exercises": 18,
    "edition": "compact"
  }
];
