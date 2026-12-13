export type ProjectCategory =
  | "All"
  | "AI & Agents"
  | "Full-Stack & Systems"
  | "Fintech & Real-Time"
  | "Client Work";

export interface FlagshipProject {
  id: string;
  number: string;
  name: string;
  tagline: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  badge: string;
  visualType: "aigentra" | "sansend" | "sayn" | "blud" | "sentinelflow";
}

export interface PaddockProject {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  status: "LIVE" | "PRIVATE" | "REPO";
}

export interface TimelineMilestone {
  year: string;
  phase: string;
  title: string;
  story: string;
  repos: string[];
}

export const TELEMETRY_STATS = [
  { label: "REPOSITORIES", value: "45", unit: "PUB + PRIV" },
  { label: "LIVE DEPLOYMENTS", value: "12+", unit: "200 OK" },
  { label: "TEST COVERAGE", value: "308", unit: "AIGENTRA GREEN" },
  { label: "HACKATHONS", value: "18+", unit: "SHIPPED" },
];

export const ORIGIN_TIMELINE: TimelineMilestone[] = [
  {
    year: "2024",
    phase: "LAP 01 // IGNITION",
    title: "Java Core, Multithreading & DSA Foundations",
    story:
      "Started with strict fundamentals—Java memory models, concurrent Threads, and systematic problem solving in Data Structures & Algorithms.",
    repos: ["Input", "Threads", "LeetCode"],
  },
  {
    year: "2025",
    phase: "LAP 02 // VELOCITY",
    title: "Full-Stack Web & Real Client Deployments",
    story:
      "Shipped production websites for real restaurants, campus communities, and organizations—learning deployment pipelines on Vercel, Netlify, and Cloudflare.",
    repos: ["Grub Monkeys", "Sanky's", "ExamLab", "Creative Core"],
  },
  {
    year: "2026",
    phase: "LAP 03 // TELEMETRY",
    title: "AI Agent Security, Distributed Systems & Mobile",
    story:
      "Built bounded financial authority layers for AI agents, 50GB+ S3 multipart file transfers, native Android IME overlays, and multi-agent cybersecurity swarms.",
    repos: ["AIGENTRA", "Sansend", "SAYN", "Blud", "SentinelFlow", "Zwapy"],
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "aigentra",
    number: "01",
    name: "AIGENTRA",
    tagline: "The AI proposes. AIGENTRA authorizes. PayPal executes. The ledger proves.",
    category: "AI Agent Security & Fintech",
    summary:
      "A deterministic financial authority layer that isolates LLMs from payment credentials and execution tools—eliminating prompt-injection and hallucinated order tampering.",
    highlights: [
      "Zero LLM payment tools—strict policy gate validates every cart & amount before execution",
      "Cryptographic auditability with Ed25519 JWS signatures & RFC 8785 canonicalization",
      "Verified by 308 passing automated tests (100% green)",
    ],
    stack: ["Next.js 14", "TypeScript", "PayPal Orders v2", "Drizzle", "PGlite", "Ed25519"],
    badge: "308 TESTS PASSING",
    visualType: "aigentra",
  },
  {
    id: "sansend",
    number: "02",
    name: "Sansend",
    tagline: "50GB+ Chunked Multipart File Transfer Platform",
    category: "Distributed Systems & Java Backend",
    summary:
      "High-throughput large file transfer engine built with Spring Boot 3.2 and Java 21, streaming 50GB+ files directly via AWS S3 multipart uploads with Redis rate limiting.",
    highlights: [
      "Chunked multipart uploads via AWS S3 & MinIO with automated expired-file cleanup",
      "Redis IP rate limiting (5 upload inits/hr), BCrypt passwords & JWT download tokens",
      "PostgreSQL 15 with Flyway migrations and full Docker Compose orchestration",
    ],
    stack: ["Spring Boot 3.2", "Java 21", "AWS S3", "PostgreSQL", "Redis", "React", "Docker"],
    liveUrl: "https://sansend.vercel.app",
    githubUrl: "https://github.com/allanmaaz/sansend",
    badge: "LIVE ON VERCEL",
    visualType: "sansend",
  },
  {
    id: "sayn",
    number: "03",
    name: "SAYN",
    tagline: "Say it. Refine it. Send it. System-Wide AI Assistant & Android IME",
    category: "Mobile Systems & Edge AI",
    summary:
      "Cross-platform voice dictation and writing-refinement assistant featuring a native Kotlin Android floating overlay and custom keyboard (IME) backed by an edge AI gateway.",
    highlights: [
      "Native Kotlin FloatingBubbleService overlay & SaynInputMethodService (IME) with password protection",
      "12 AI refinement modes + word-level diff comparison",
      "Cloudflare Workers AI gateway (Gemini, OpenAI, Groq, Workers AI) + Supabase RLS",
    ],
    stack: ["Kotlin", "Flutter", "React", "TypeScript", "Cloudflare Workers", "Supabase"],
    liveUrl: "https://sayn.pages.dev",
    githubUrl: "https://github.com/allanmaaz/sayn",
    badge: "MONOREPO // ANDROID + EDGE",
    visualType: "sayn",
  },
  {
    id: "blud",
    number: "04",
    name: "Blud",
    tagline: "Real-Time Campus Common Room — No Reels, Just Live Connections",
    category: "Full-Stack & Real-Time WebSockets",
    summary:
      "University-only social platform combining a live common-room feed, campus activity heatmap, classifieds, and shared radio ticker over STOMP WebSockets.",
    highlights: [
      "Real-time bidirectional messaging & live radio ticker via STOMP WebSockets & SockJS",
      "Spring Boot backend paired with Next.js App Router & NextAuth",
      "AI-generated Campus Vibe Check & interactive activity heatmap",
    ],
    stack: ["Next.js", "TypeScript", "Spring Boot", "STOMP WebSockets", "NextAuth", "Framer Motion"],
    liveUrl: "https://blud-sage.vercel.app",
    githubUrl: "https://github.com/allanmaaz/blud",
    badge: "LIVE ON VERCEL",
    visualType: "blud",
  },
  {
    id: "sentinelflow",
    number: "05",
    name: "SentinelFlow",
    tagline: "Autonomous 5-Agent Cybersecurity Swarm",
    category: "Multi-Agent AI & Security",
    summary:
      "Built for Fetch.ai Fetch-A-Thon 3.0—a collaborative 5-agent uAgents swarm that correlates brute-force logins in milliseconds, severs sessions in 1 tap, and issues SHA-256 proof.",
    highlights: [
      "5 specialized Fetch.ai uAgents coordinating detection, revocation, and auditing",
      "1-tap session revocation via 0.1 FET micro-authorization inside ASI:One",
      "Independent Auditor Agent verifies active_sessions == 0 & signs SHA-256 certificate",
    ],
    stack: ["Python", "Fetch.ai uAgents", "ASI:One", "SHA-256", "Pytest"],
    liveUrl: "https://agentverse.ai/agents/details/agent1qwstka0f7sjyd0ux69zfv9pu66testhc807cdhx8yvav3u0eml7nwptkdfy",
    githubUrl: "https://github.com/allanmaaz/sentinal",
    badge: "LIVE ON AGENTVERSE",
    visualType: "sentinelflow",
  },
];

export const PADDOCK_PROJECTS: PaddockProject[] = [
  {
    id: "zwapy",
    name: "Zwapy",
    subtitle: "The Neural Student Network",
    category: "Full-Stack & Systems",
    description:
      "P2P student skill-exchange network with Skill Coins economy, 0ms Supabase Realtime chat, Algolia search, and Gemini AI post-session skill verification exams.",
    stack: ["React", "Supabase Realtime", "Gemini AI", "Algolia", "Sentry"],
    liveUrl: "https://zwapy.com",
    status: "LIVE",
  },
  {
    id: "turfout",
    name: "TurfOut",
    subtitle: "Multi-Sport Live Scoring & Club Ops",
    category: "Fintech & Real-Time",
    description:
      "Real-time match scoring, squad selection, and leaderboards across Cricket, Football, and Badminton for local turfs.",
    stack: ["React", "TypeScript", "Vite", "Supabase", "Cloudflare Pages"],
    liveUrl: "https://turfout.pages.dev",
    status: "LIVE",
  },
  {
    id: "bankitis",
    name: "Bankitis",
    subtitle: "Online Banking & UPI Core",
    category: "Fintech & Real-Time",
    description:
      "Deterministic UPI transfer engine with 6-digit PIN lockout, daily transfer ceilings, admin freeze console, and PDF/CSV ledger exports.",
    stack: ["React", "Tailwind CSS", "jsPDF", "PapaParse", "Cloudflare Pages"],
    liveUrl: "https://bankitis.pages.dev",
    githubUrl: "https://github.com/allanmaaz/bankitis",
    status: "LIVE",
  },
  {
    id: "reviewguard",
    name: "ReviewGuard",
    subtitle: "Fake Product Review ML Detector",
    category: "AI & Agents",
    description:
      "End-to-end NLP classification pipeline using Scikit-Learn & NLTK served via FastAPI with a clean React interface.",
    stack: ["Python", "Scikit-Learn", "NLTK", "FastAPI", "React"],
    liveUrl: "https://thetruemava.pages.dev/",
    githubUrl: "https://github.com/allanmaaz/MLP",
    status: "LIVE",
  },
  {
    id: "hash",
    name: "Consensus (hash)",
    subtitle: "Permissioned vs Permissionless Visualizer",
    category: "Full-Stack & Systems",
    description:
      "Interactive prototype comparing permissioned and permissionless blockchain consensus architectures deployed on Cloudflare Workers.",
    stack: ["React", "JavaScript", "Cloudflare Workers", "Wrangler"],
    liveUrl: "https://hash.allanmaazimdad.workers.dev",
    githubUrl: "https://github.com/allanmaaz/hash",
    status: "LIVE",
  },
  {
    id: "sankys",
    name: "Sanky's Burger House",
    subtitle: "Restaurant Web Experience",
    category: "Client Work",
    description:
      "Production restaurant website and ordering showcase built for a Bangalore burger brand.",
    stack: ["React", "TypeScript", "Supabase", "Tailwind CSS", "Vercel"],
    liveUrl: "https://sankys.vercel.app",
    status: "LIVE",
  },
  {
    id: "grubmonkeys",
    name: "Grub Monkeys 3D",
    subtitle: "Retro-Futuristic 60s Diner",
    category: "Client Work",
    description:
      "Immersive 3D American diner landing page with React Three Fiber, Framer Motion, Lenis smooth scroll, and Supabase reviews.",
    stack: ["React Three Fiber", "Three.js", "Framer Motion", "Lenis", "Netlify"],
    liveUrl: "https://grubmonkeys.netlify.app/",
    githubUrl: "https://github.com/allanmaaz/grub-monkeys",
    status: "LIVE",
  },
  {
    id: "examlab",
    name: "ExamLab",
    subtitle: "Instant Exam Slip Lookup",
    category: "Client Work",
    description:
      "High-speed student exam slip lookup and PDF download portal deployed on Cloudflare Pages.",
    stack: ["React", "Vite", "React Router", "Cloudflare Pages"],
    liveUrl: "https://examlab-alq.pages.dev",
    status: "LIVE",
  },
  {
    id: "jla",
    name: "JLA-1955",
    subtitle: "Association Member Portal",
    category: "Client Work",
    description:
      "Official member portal for the Jamauth-e-Lababeen Association (est. 1955) with authentication and member management.",
    stack: ["React", "TypeScript", "Supabase", "Firebase"],
    status: "PRIVATE",
  },
];

export const SKILL_GROUPS = [
  {
    group: "Languages",
    items: [
      { name: "Java 21", projects: ["Sansend", "Blud", "LeetCode"] },
      { name: "TypeScript", projects: ["AIGENTRA", "SAYN", "Blud", "TurfOut", "Grub Monkeys"] },
      { name: "Python", projects: ["SentinelFlow", "ReviewGuard"] },
      { name: "Kotlin / Swift", projects: ["SAYN"] },
      { name: "SQL", projects: ["Sansend", "AIGENTRA", "SAYN"] },
    ],
  },
  {
    group: "Backend & Data",
    items: [
      { name: "Spring Boot 3", projects: ["Sansend", "Blud"] },
      { name: "Next.js 14", projects: ["AIGENTRA", "Blud"] },
      { name: "FastAPI", projects: ["ReviewGuard"] },
      { name: "PostgreSQL / Flyway", projects: ["Sansend", "AIGENTRA"] },
      { name: "Redis", projects: ["Sansend"] },
      { name: "Supabase (RLS/Realtime)", projects: ["SAYN", "Zwapy", "TurfOut", "JLA-1955"] },
    ],
  },
  {
    group: "Cloud, Edge & Security",
    items: [
      { name: "Cloudflare Workers / Pages", projects: ["SAYN", "Consensus (hash)", "Bankitis", "ExamLab"] },
      { name: "AWS S3 / MinIO", projects: ["Sansend"] },
      { name: "Docker", projects: ["Sansend"] },
      { name: "Ed25519 / JWT / BCrypt", projects: ["AIGENTRA", "Sansend", "SentinelFlow"] },
    ],
  },
  {
    group: "AI / Agents & Mobile",
    items: [
      { name: "Google Gemini / OpenAI / Groq", projects: ["SAYN", "Zwapy"] },
      { name: "Fetch.ai uAgents", projects: ["SentinelFlow"] },
      { name: "Scikit-Learn / NLTK", projects: ["ReviewGuard"] },
      { name: "Android IME & Overlay", projects: ["SAYN"] },
    ],
  },
];
