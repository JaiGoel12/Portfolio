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
    company: "73 Strings (Goldman Sachs-backed FinTech), Bengaluru",
    summary:
      "Delivered 346+ commits across 178 merged PRs to a large-scale Spring Boot microservices backend serving enterprise financial products.",
    bullets: [
      "Designed and deployed 15+ RESTful APIs end-to-end (DTOs, DAOs, service, controller layers) integrating Elasticsearch, MySQL/PostgreSQL, and Redis — handling complex filtered, versioned data retrieval at scale.",
      "Architected multi-tenant, multi-business-unit data isolation across the API layer, enabling secure onboarding of enterprise clients without data leakage.",
      "Engineered a financial computation engine for NPV, IRR, and discount rate calculations with configurable models, batch aggregation, and data transformation pipelines.",
      "Built internal APIs for cross-service data synchronization with token-based auth and developed a reusable API logging utility capturing response times across all outgoing microservice calls.",
      "Eliminated N+1 query patterns; migrated external calls from reactive (WebFlux) to synchronous (RestTemplate) where appropriate, reducing unnecessary overhead.",
      "Profiled and optimized high-latency APIs using Datadog APM; refactored thread-pool concurrency and tuned Elasticsearch queries — achieving measurable latency reduction across critical endpoints.",
      "Resolved 20+ production bugs spanning data mappings, date-handling edge cases, null-pointer exceptions, and currency-conversion mismatches — reducing client-reported incidents by 40%.",
      "Authored 150+ unit tests using JUnit 5, Mockito, and JaCoCo, driving code coverage from ~55% to 95%+ line coverage and 85%+ branch coverage.",
      "Participated in 76+ code review cycles, refactored monolithic methods into modular helpers, maintained Swagger/OpenAPI documentation, and standardized logging severity levels.",
    ],
    accent: "violet",
  },
  {
    date: "Nov 2024 — Dec 2024",
    role: "Java Developer Intern",
    company: "Octanet Solutions",
    bullets: [
      "Developed RESTful APIs using Spring Boot and Spring MVC, improving data flow efficiency by 30% through optimized request handling and service architecture.",
      "Integrated Spring Boot backend with React frontend, boosting UI responsiveness by implementing efficient state management.",
      "Resolved 10+ technical issues across the application stack, reducing average resolution time by 25% through systematic debugging and root-cause analysis.",
    ],
    accent: "teal",
  },
];

export const projects: ProjectItem[] = [
  {
    num: "01",
    icon: "🔗",
    title: "Snip.ly — URL Shortener (Microservices)",
    description:
      "Distributed URL shortener with microservices communicating via gRPC (Protocol Buffers). Features Redis cache-aside for sub-millisecond redirects, sliding-window rate limiter, Apache Kafka event-driven analytics pipeline, JWT auth, Base62 short-code generation with collision detection, and a React dashboard with Recharts-powered analytics.",
    tech: ["Node.js", "React", "Kafka", "Cassandra", "Redis", "gRPC"],
    iconTint: "teal",
    featured: true,
    links: {
      repo: "https://github.com/JaiGoel12/Snip.ly",
      live: "https://url-shortener-phi-eight-99.vercel.app/",
    },
  },
  {
    num: "02",
    icon: "📚",
    title: "Maths Academy — Ed-Tech Mobile App",
    description:
      "Full-stack cross-platform mobile learning app for CBSE math students (Classes 9–12) with an integrated admin CMS. Features Google OAuth (PKCE), timed assessment engine, weekly leaderboard, push notification pipeline via Expo Push Tokens & Supabase Edge Functions, and Row Level Security policies.",
    tech: ["React Native", "Expo", "TypeScript", "Supabase"],
    iconTint: "orange",
    links: {
      repo: "https://github.com/JaiGoel12/Maths-Academy",
    },
  },
  {
    num: "03",
    icon: "🖥️",
    title: "Real-Time Collaborative Code Editor",
    description:
      "Real-time collaborative code editor enabling multiple developers to code synchronously with incremental change broadcasting (insert/delete/replace ops). WebSocket-based synchronization with room-scoped events, cursor tracking, typing indicators, Clerk auth with user presence, and multi-language editing via CodeMirror. Registered Copyright.",
    tech: ["React", "Node.js", "Socket.io", "CodeMirror", "Clerk"],
    iconTint: "violet",
    links: {
      repo: "https://github.com/JaiGoel12/Realtime-code-editor",
      live: "https://realtime-code-editor-ashen.vercel.app/",
    },
  },
  {
    num: "04",
    icon: "🔐",
    title: "Enhanced MFA Using AI",
    description:
      "Multi-factor biometric authentication combining real-time face recognition (OpenCV), voice biometrics via GMM with MFCC-based audio feature extraction, and secret phrase verification via Google Speech Recognition API. Includes Fernet symmetric encryption (AES-128-CBC) with secure deletion on auth failure and modular pipeline with graceful degradation.",
    tech: ["Python", "OpenCV", "Scikit-learn", "Librosa", "Cryptography"],
    iconTint: "teal",
    links: {
      repo: "https://github.com/JaiGoel12/Enhanced-MFA-using-AI",
    },
  },
];
