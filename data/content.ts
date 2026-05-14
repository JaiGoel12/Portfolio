export type ExperienceItem = {
  date: string;
  role: string;
  company: string;
  summary?: string;
  bullets: string[];
  accent?: "violet" | "teal";
};

export type ProjectItem = {
  num: string;
  icon: string;
  title: string;
  description: string;
  tech: string[];
  iconTint: "teal" | "orange" | "violet";
  /** Wider bento cell on large screens */
  featured?: boolean;
  links: {
    repo?: string;
    live?: string;
  };
};

export const experiences: ExperienceItem[] = [
  {
    date: "Mar 2025 — Present",
    role: "Software Developer Intern",
    company: "73Strings, Bengaluru",
    summary:
      "Worked on backend performance optimization and feature development for enterprise financial products using Spring Boot.",
    bullets: [
      "Developed and enhanced features for the Pluto Excel Add-In, improving usability and functionality.",
      "Implemented backend caching mechanisms, significantly reducing API response times.",
      "Optimized multiple high-latency APIs using Datadog insights and performance monitoring.",
      "Provided on-call support and fixed critical production bugs to ensure system reliability.",
    ],
    accent: "violet",
  },
  {
    date: "Mar 2024 — Apr 2024",
    role: "Event Management & Coordination",
    company: "BAJA SAE",
    bullets: [
      "Acted as primary liaison between judges and BAJA SAE teams during evaluations.",
      "Managed judge scheduling, coordination, and evaluation flow throughout the event.",
      "Supported large-scale technical competition operations end-to-end.",
    ],
    accent: "teal",
  },
];

export const projects: ProjectItem[] = [
  {
    num: "01",
    icon: "📱",
    title: "WhatsApp AddON",
    description:
      "A privacy-focused React Native app extending WhatsApp with auto video trimming for statuses, archived status history, community creation with broadcast messaging, and full local-storage privacy for call history and chats.",
    tech: ["React Native", "Expo", "Node.js", "TypeScript"],
    iconTint: "teal",
    links: {
      repo: "https://github.com/JaiGoel12/App-Dev-Whatsapp-Addon",
    },
  },
  {
    num: "02",
    icon: "🔐",
    title: "Enhanced MFA Using AI",
    description:
      "Multi-factor biometric authentication system combining face recognition, voice biometrics via GMM, and secret phrase verification. Includes automatic file encryption and real-time ML-based authentication processing on failed attempts.",
    tech: ["Python", "OpenCV", "Scikit-learn", "Librosa", "Cryptography"],
    iconTint: "orange",
    links: {
      repo: "https://github.com/JaiGoel12/Enhanced-MFA-using-AI",
    },
  },
  {
    num: "03",
    icon: "🖥️",
    title: "Real-Time Collaborative Code Editor",
    description:
      "Solves remote pair programming challenges by enabling synchronous multi-developer coding. WebSocket-based with Socket.io for instant updates, Clerk authentication, room management, and user presence tracking. Copyright applied.",
    tech: ["React", "Node.js", "Socket.io", "CodeMirror", "Clerk"],
    iconTint: "violet",
    featured: true,
    links: {
      repo: "https://github.com/JaiGoel12/Realtime-code-editor",
      live: "https://realtime-code-editor-ashen.vercel.app/",
    },
  },
];
