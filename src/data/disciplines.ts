export type DisciplineCategory = "Computer Science & Software" | "Engineering";

export type Discipline = {
  slug: string;
  name: string;
  category: DisciplineCategory;
  summary: string;
  tools: string[];
  learn: string[];
};

/**
 * Website catalog of supported disciplines.
 * The desktop app supports about 45 disciplines. This file lists the
 * disciplines documented for the website (24). Add entries here to publish
 * more from the desktop catalog — no component changes are needed.
 */
export const disciplines: Discipline[] = [
  // ---------------------------------------------------------------------
  // Computer Science & Software
  // ---------------------------------------------------------------------
  {
    slug: "data-science",
    name: "Data Science",
    category: "Computer Science & Software",
    summary:
      "Turn raw data into answers. Data science combines statistics, programming and storytelling to find patterns and support decisions.",
    tools: ["Python", "Jupyter", "pandas", "PostgreSQL"],
    learn: [
      "Cleaning and exploring real datasets",
      "Statistics and data visualisation",
      "Building your first end-to-end analysis",
    ],
  },
  {
    slug: "machine-learning",
    name: "Machine Learning",
    category: "Computer Science & Software",
    summary:
      "Teach computers to find patterns and make predictions from data. You will train, test and improve models instead of writing every rule by hand.",
    tools: ["Python", "scikit-learn", "Jupyter", "PyTorch"],
    learn: [
      "Supervised and unsupervised learning",
      "Training, testing and evaluating models",
      "Responsible use of model results",
    ],
  },
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    category: "Computer Science & Software",
    summary:
      "Go beyond model training into reasoning, language and intelligent systems. AI builds on machine learning to solve wider problems.",
    tools: ["Python", "PyTorch", "Jupyter", "Git"],
    learn: [
      "Neural networks and deep learning basics",
      "Working with language and vision models",
      "Evaluating intelligent systems",
    ],
  },
  {
    slug: "web-development",
    name: "Web Development",
    category: "Computer Science & Software",
    summary:
      "Build the pages and apps people use in a browser. Web development covers structure, style, interaction and how a site reaches the internet.",
    tools: ["VS Code", "Node.js", "Git", "React"],
    learn: [
      "HTML, CSS and JavaScript fundamentals",
      "Building responsive interfaces",
      "Publishing a project to the web",
    ],
  },
  {
    slug: "backend-development",
    name: "Backend Development",
    category: "Computer Science & Software",
    summary:
      "Build the logic behind an application: APIs, data storage, authentication and the parts users never see but always depend on.",
    tools: ["Node.js", "PostgreSQL", "Docker", "Git"],
    learn: [
      "Designing APIs and data models",
      "Working with databases from code",
      "Deploying reliable services",
    ],
  },
  {
    slug: "mobile-development",
    name: "Mobile Development",
    category: "Computer Science & Software",
    summary:
      "Create apps for phones and tablets. Learn how mobile interfaces differ from desktop ones and how to ship an app to real devices.",
    tools: ["React Native", "Android Studio", "VS Code", "Git"],
    learn: [
      "Mobile interface patterns",
      "Device features and local storage",
      "Building and testing an app",
    ],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    category: "Computer Science & Software",
    summary:
      "Protect systems, networks and data. Cybersecurity teaches you how attackers think and how defenders find and close weaknesses.",
    tools: ["Linux", "Wireshark", "Python", "VirtualBox"],
    learn: [
      "Networking and system fundamentals",
      "Common vulnerabilities and defences",
      "Safe practice in lab environments",
    ],
  },
  {
    slug: "cloud-computing",
    name: "Cloud Computing",
    category: "Computer Science & Software",
    summary:
      "Run software on shared computers in data centres instead of one desktop. Learn how cloud platforms provide servers, storage and services on demand.",
    tools: ["Linux", "Docker", "Git", "AWS CLI"],
    learn: [
      "Core cloud service models",
      "Deploying and scaling applications",
      "Cost awareness and cloud security basics",
    ],
  },
  {
    slug: "devops",
    name: "DevOps",
    category: "Computer Science & Software",
    summary:
      "Connect writing code with running it in production. DevOps focuses on automation, delivery pipelines and reliable operations.",
    tools: ["Git", "Docker", "Linux", "Kubernetes"],
    learn: [
      "Version control and automation",
      "Containers and delivery pipelines",
      "Monitoring and reliable releases",
    ],
  },
  {
    slug: "game-development",
    name: "Game Development",
    category: "Computer Science & Software",
    summary:
      "Design and build interactive games. You will learn game mechanics, graphics, sound and how to finish a playable project.",
    tools: ["Godot", "Blender", "VS Code", "Git"],
    learn: [
      "Game loops, scenes and levels",
      "2D and 3D fundamentals",
      "Finishing and sharing a small game",
    ],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    category: "Computer Science & Software",
    summary:
      "Shape how products look, feel and work for real people. UI/UX design pairs research and interaction design with visual craft.",
    tools: ["Figma", "VS Code", "Git"],
    learn: [
      "User research and wireframing",
      "Interaction and visual design",
      "Testing designs with users",
    ],
  },
  {
    slug: "database-administration",
    name: "Database Administration",
    category: "Computer Science & Software",
    summary:
      "Keep data safe, fast and available. Database administration covers database setup, backups, performance and access control.",
    tools: ["PostgreSQL", "MySQL", "Linux", "pgAdmin"],
    learn: [
      "Database design and SQL",
      "Backups, recovery and permissions",
      "Performance tuning basics",
    ],
  },
  {
    slug: "networking",
    name: "Networking",
    category: "Computer Science & Software",
    summary:
      "Understand how computers talk to each other. Networking covers the protocols, hardware and configuration that keep data moving.",
    tools: ["Wireshark", "Cisco Packet Tracer", "Linux", "VirtualBox"],
    learn: [
      "IP addressing, routing and switching",
      "Protocols and traffic analysis",
      "Designing and troubleshooting networks",
    ],
  },

  // ---------------------------------------------------------------------
  // Engineering
  // ---------------------------------------------------------------------
  {
    slug: "electrical-engineering",
    name: "Electrical Engineering",
    category: "Engineering",
    summary:
      "Work with circuits, power and electrical systems. Electrical engineering spans power generation, electronics and control.",
    tools: ["MATLAB", "Simulink", "LTspice", "Python"],
    learn: [
      "Circuit theory and analysis",
      "Electrical machines and power systems",
      "Simulation and measurement",
    ],
  },
  {
    slug: "electronics-engineering",
    name: "Electronics Engineering",
    category: "Engineering",
    summary:
      "Build the hardware behind modern devices. Electronics engineering covers components, circuit boards and embedded devices.",
    tools: ["KiCad", "LTspice", "Arduino IDE", "Python"],
    learn: [
      "Analog and digital electronics",
      "Schematic and PCB design",
      "Testing and debugging circuits",
    ],
  },
  {
    slug: "mechanical-engineering",
    name: "Mechanical Engineering",
    category: "Engineering",
    summary:
      "Design, model and analyse machines and structures. Mechanical engineering turns ideas into parts that can be made and tested.",
    tools: ["SolidWorks", "Fusion 360", "AutoCAD", "MATLAB"],
    learn: [
      "Mechanics and materials",
      "CAD modelling and technical drawing",
      "Stress and thermal analysis",
    ],
  },
  {
    slug: "civil-engineering",
    name: "Civil Engineering",
    category: "Engineering",
    summary:
      "Plan and build the infrastructure around us: structures, roads, water and bridges. Civil engineering combines design, materials and safety.",
    tools: ["AutoCAD", "Revit", "STAAD.Pro", "MATLAB"],
    learn: [
      "Structural analysis and materials",
      "Design drawings and modelling",
      "Surveying and project planning",
    ],
  },
  {
    slug: "mechatronics",
    name: "Mechatronics",
    category: "Engineering",
    summary:
      "Join mechanical systems with electronics and software. Mechatronics engineers build machines that sense, decide and move.",
    tools: ["MATLAB", "Simulink", "Fusion 360", "Arduino IDE"],
    learn: [
      "Mechanical design and electronics",
      "Sensors, actuators and control",
      "Building integrated systems",
    ],
  },
  {
    slug: "embedded-systems",
    name: "Embedded Systems",
    category: "Engineering",
    summary:
      "Program devices that live inside everyday products. Embedded systems sit close to the hardware, where memory and timing matter.",
    tools: ["Arduino IDE", "STM32CubeIDE", "PlatformIO", "Python"],
    learn: [
      "Microcontroller programming in C and C++",
      "Sensors, timing and low-level debugging",
      "Building a working prototype",
    ],
  },
  {
    slug: "robotics",
    name: "Robotics",
    category: "Engineering",
    summary:
      "Make machines that perceive and act in the physical world. Robotics combines mechanics, electronics and intelligent control.",
    tools: ["ROS 2", "Python", "Arduino IDE", "Gazebo"],
    learn: [
      "Kinematics and robot control",
      "Sensors, mapping and planning",
      "Simulation and real-robot testing",
    ],
  },
  {
    slug: "computer-engineering",
    name: "Computer Engineering",
    category: "Engineering",
    summary:
      "Live between hardware and software. Computer engineering designs the processors, devices and low-level systems software that computers run on.",
    tools: ["Python", "C++", "Linux", "STM32CubeIDE"],
    learn: [
      "Digital logic and computer architecture",
      "Operating systems and embedded programming",
      "Hardware-software co-design",
    ],
  },
  {
    slug: "telecommunications",
    name: "Telecommunications",
    category: "Engineering",
    summary:
      "Move information across distance. Telecommunications covers mobile networks, fibre, radio and the systems that carry voice and data.",
    tools: ["MATLAB", "Wireshark", "Simulink", "Python"],
    learn: [
      "Signals, modulation and networks",
      "Mobile and wireless systems",
      "Network design and troubleshooting",
    ],
  },
  {
    slug: "industrial-engineering",
    name: "Industrial Engineering",
    category: "Engineering",
    summary:
      "Make organisations work better. Industrial engineering studies people, processes and data to cut waste and improve quality.",
    tools: ["Excel", "Python", "Power BI", "AnyLogic"],
    learn: [
      "Process analysis and improvement",
      "Operations research and simulation",
      "Data-driven decision making",
    ],
  },
  {
    slug: "chemical-engineering",
    name: "Chemical Engineering",
    category: "Engineering",
    summary:
      "Design the processes that turn raw materials into useful products. Chemical engineering balances chemistry with large-scale equipment and safety.",
    tools: ["MATLAB", "Python", "Aspen HYSYS", "Excel"],
    learn: [
      "Process calculations and thermodynamics",
      "Process simulation",
      "Safety and plant design basics",
    ],
  },
];

export const disciplineCategories: ("All" | DisciplineCategory)[] = [
  "All",
  "Computer Science & Software",
  "Engineering",
];
