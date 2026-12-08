import type { IconType } from "react-icons";
import {
  FaPrescriptionBottleAlt,
  FaStore,
  FaPaw,
  FaStar,
  FaSeedling,
  FaRobot,
  FaProjectDiagram,
  FaTerminal,
  FaRoad,
  FaBookOpen,
  FaCloud,
  FaTshirt,
  FaShieldAlt,
} from "react-icons/fa";
import { GiPlasticDuck } from "react-icons/gi";

export type ProjectCategory = "Hackathon" | "Personal" | "Client";

export interface Project {
  title: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  fullDescription: string;
  icon: IconType;
  /** Hex colour used for the card's accent glow and icon key */
  tint: string;
  cover?: string;
  /** App icon shown in place of a screenshot */
  logo?: string;
  /** Private repository: no code link is shown */
  isPrivate?: boolean;
  platform: "Web" | "Android" | "Desktop" | "CLI" | "API";
  badge?: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  features: string[];
}

export const projects: Project[] = [
  {
    title: "Script Doctor",
    category: "Hackathon",
    tagline: "Reads a doctor's handwriting before it causes harm",
    description:
      "Photograph a handwritten prescription and get a transcription, plain-language directions, and on-device safety checks.",
    fullDescription:
      "An Android app built for DSH Hacks V2 (AI x Healthcare). It transcribes each medication line with Gemini vision, explains the directions in plain language, admits uncertainty with confidence ratings and alternate readings, then runs safety rules on the device: error-prone abbreviations, dose-format traps, look-alike drug pairs, and high-alert drugs. Everything rolls up into a single risk level.",
    icon: FaPrescriptionBottleAlt,
    tint: "#e5484d",
    cover: "/projects/script-doctor/08_result_top.webp",
    platform: "Android",
    badge: "DSH Hacks V2",
    techStack: ["Kotlin Multiplatform", "Compose", "Gemini API", "Ktor"],
    githubUrl: "https://github.com/JasperRosales/script-doctor",
    features: [
      "Structured transcription of drug, strength, route, frequency and duration",
      "Confidence rating and alternate readings for every medication",
      "On-device checks for ISMP abbreviations, trailing zeros, and look-alike drugs",
      "Risk banner: low risk, verify before use, or confirm with prescriber",
      "Local scan history",
    ],
  },
  {
    title: "Quack Overflow",
    category: "Hackathon",
    tagline: "The AI rubber duck that refuses to give you the answer",
    description:
      "A Socratic debugging partner: paste your code, explain the bug, and an animated duck asks questions until you find it yourself.",
    fullDescription:
      "Built for Next Byte Hacks V5. Beginners paste errors into AI tools, copy the fix, and learn nothing. Quack only asks questions. Every reply goes through a two-stage leak guard, a deterministic near-copy detector and an AI judge, so the duck never hands over the fix. Code runs in the browser and every solved bug lands in a journal.",
    icon: GiPlasticDuck,
    tint: "#f5b300",
    cover: "/projects/quack-overflow/2-debug-conversation.webp",
    platform: "Web",
    badge: "Next Byte Hacks V5",
    techStack: ["Next.js", "TypeScript", "Gemini API", "Pyodide", "Monaco"],
    githubUrl: "https://github.com/JasperRosales/quack-overflow",
    liveUrl: "https://quack-overflow-bice.vercel.app",
    features: [
      "Question-only duck chat with a four-step hint ladder",
      "Leak guard using Smith-Waterman alignment plus an LLM judge",
      "Runs Python and JavaScript in sandboxed Web Workers",
      "Bug journal that spots your repeat mistakes",
      "Voice mode and Lighthouse accessibility score of 100",
    ],
  },
  {
    title: "Zoih",
    category: "Personal",
    tagline: "Coding agents in your pocket",
    description:
      "An Android app that turns my PC into a programming assistant I can drive from my phone, with any coding agent.",
    fullDescription:
      "Zoih connects to a PC over SSH through a private Tailscale network and runs a coding agent CLI headless in the chosen project: Claude Code, Copilot, OpenCode, Antigravity, or a custom command. Answers and tool calls stream back as a chat. It also has a live shell, an SFTP file browser, and usage limits for every agent. It started as a TypeScript CLI agent and grew into a native app.",
    icon: FaTerminal,
    tint: "#ff801f",
    cover: "/projects/zoih/chat.webp",
    logo: "/projects/zoih/logo.webp",
    platform: "Android",
    isPrivate: true,
    techStack: ["Kotlin", "Jetpack Compose", "SSH", "Tailscale", "TypeScript"],
    features: [
      "Streams answers and tool calls from Claude Code, Copilot, OpenCode or Antigravity",
      "Separate chat and session per project and agent",
      "Read-only, Edits or Full autonomy chosen up front",
      "Live shell with a pseudo-terminal and an SFTP file browser",
      "Connection banner that explains what's wrong",
    ],
  },
  {
    title: "Freeway",
    category: "Personal",
    tagline: "Free AI models for OpenCode in one click",
    description:
      "A desktop app that pools free AI tiers and plugs them into OpenCode, with each model sized to its real context window.",
    fullDescription:
      "Freeway wires three tools together so a coding agent runs on free models. It starts FreeLLMAPI in Docker to pool free tiers and track every quota, registers it in OmniRoute as a provider with fallback combos, and writes an OpenCode provider where each model carries its real context window, so OpenCode compacts before a provider rejects the prompt. With no accounts it already serves dozens of models, and every free key you paste in unlocks more.",
    icon: FaRoad,
    tint: "#00664f",
    cover: "/projects/freeway/overview.webp",
    logo: "/projects/freeway/logo.webp",
    platform: "Desktop",
    isPrivate: true,
    techStack: ["Electron", "Node.js", "Docker", "OmniRoute", "FreeLLMAPI"],
    features: [
      "One button starts both services, fetches the free models, configures OpenCode and tests a real request",
      "Fallback combos for the smartest, fastest and longest-context free models",
      "Context and output limits for every model written into OpenCode",
      "Paste a free provider key and Freeway checks it, then syncs the new models",
      "The same pipeline as a CLI: freeway up, status and add-key",
    ],
  },
  {
    title: "PetPal",
    category: "Personal",
    tagline: "A pixel pet that grows from your real steps",
    description:
      "An offline-first habit game. Raise a pet with your steps and battle friends nearby over Bluetooth or a hotspot.",
    fullDescription:
      "PetPal turns habits into a game with no account and no internet needed. Your pet levels up from real step counts, learns moves, and fights friends in local 1v1 or 2v2 battles over Bluetooth or LAN. There's also a co-op ten-floor raid dungeon. Pet and move docs are generated straight from the game data.",
    icon: FaPaw,
    tint: "#30a46c",
    cover: "/projects/petpal/home.webp",
    logo: "/projects/petpal/logo.webp",
    platform: "Android",
    techStack: ["Kotlin Multiplatform", "Compose", "Room", "Koin", "Bluetooth"],
    githubUrl: "https://github.com/JasperRosales/petpal",
    features: [
      "Pet growth driven by the step sensor",
      "Local battles over Bluetooth or LAN, 1v1 and Duo 2v2",
      "Co-op raid dungeon with a boss floor",
      "In-app updates from GitHub releases",
    ],
  },

  {
    title: "Astra",
    category: "Hackathon",
    tagline: "A journal where every entry becomes a star",
    description:
      "Journal entries become stars in your own night sky, forming constellations you can explore, search and replay.",
    fullDescription:
      "Mood sets each star's colour and importance sets its brightness. Entries that share a name link into labelled constellations. Pan and zoom the sky, scrub the timeline to see it on any past day, or press play to watch it form star by star. Built for a website hackathon with plain HTML, CSS and Canvas, with no frameworks and no backend.",
    icon: FaStar,
    tint: "#6e56cf",
    cover: "/projects/astra/desktop-sky.webp",
    platform: "Web",
    badge: "Hackathon",
    techStack: ["JavaScript", "Canvas 2D", "HTML", "CSS"],
    githubUrl: "https://github.com/JasperRosales/astra",
    liveUrl: "https://jasperrosales.github.io/astra/",
    features: [
      "Entries become stars coloured by mood",
      "Constellations, search, and a sky report",
      "Timeline scrubbing and star-by-star replay",
      "Export, import, and save the sky as a PNG",
    ],
  },

  {
    title: "Isha",
    category: "Personal",
    tagline: "A personal assistant that runs your day from your phone",
    description:
      "A native Android assistant that reads your mail, deadlines and budget, acts in your apps, and keeps working offline.",
    fullDescription:
      "Isha is a personal assistant built for daily life rather than coding. It chats with Groq and Gemini, acts in Gmail, Calendar, Classroom, Drive and Notion through Composio, and asks for approval before anything consequential. When the phone is offline it switches to a small on-device model. Deadlines, a mail digest and the budget all sync to the phone, so they work without a connection.",
    icon: FaRobot,
    tint: "#f76b15",
    cover: "/projects/isha/home.webp",
    logo: "/projects/isha/logo.webp",
    platform: "Android",
    isPrivate: true,
    techStack: ["Kotlin", "Jetpack Compose", "Gemini API", "Groq", "Composio", "MediaPipe"],
    features: [
      "Tool calls across Gmail, Calendar, Classroom, Drive and Notion, with an approval card",
      "Offline mode with on-device models such as Gemma 3 and Qwen 2.5",
      "Budget tracking by chat, plus a Classroom deadline view",
      "Push replies, exact-time reminders and a daily briefing",
      "Voice mode, home-screen widget, and Share to isha",
      "Practice exams generated from your notes, PDFs or slides",
    ],
  },
  {
    title: "Cann",
    category: "Personal",
    tagline: "Automation pipelines across 1,000+ apps",
    description:
      "Chain app actions into flows that run on demand, once, every few minutes, or daily, straight from an Android phone.",
    fullDescription:
      "Cann builds automations on top of Composio. A flow is a list of tool calls that run in order, and each step can use earlier results. Describe a flow in plain words and the AI finds the right tools and builds the steps for you. Flows run manually or on a schedule with WorkManager, and results land in a Runs tab and as notifications.",
    icon: FaProjectDiagram,
    tint: "#ff8a3d",
    cover: "/projects/cann/flow-editor.webp",
    logo: "/projects/cann/logo.webp",
    platform: "Android",
    isPrivate: true,
    techStack: ["Kotlin", "Jetpack Compose", "WorkManager", "Composio"],
    features: [
      "Flows that run manually, once, every N minutes, or daily",
      "Pass results between steps with templates like {{step1.path}}",
      "Build or edit a flow by describing it in plain words",
      "Connect app accounts with managed OAuth",
    ],
  },


  {
    title: "Flori",
    category: "Personal",
    tagline: "The language of flowers",
    description:
      "A flower encyclopedia with meanings, colour codes, and care guides for 120 blooms.",
    fullDescription:
      "Flori helps people explore flowers and what they mean. Search by name, colour or feeling, open any flower for its full story, including what each colour and stem count says, and learn how to water and care for it.",
    icon: FaSeedling,
    tint: "#46a758",
    cover: "/projects/flori/home.webp",
    platform: "Web",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    githubUrl: "https://github.com/JasperRosales/Flori",
    liveUrl: "https://flori-lovat.vercel.app",
    features: [
      "Search by name, colour, or meaning",
      "Colour and stem-count meanings",
      "Watering, sunlight and care guides",
      "Favourites for quick access",
    ],
  },
  {
    title: "Rust Learnings",
    category: "Personal",
    tagline: "An interactive course I built to master Rust",
    description:
      "A free, dependency-free web course following the roadmap.sh Rust track, with 68 lessons, 400+ runnable examples and 22 visualizations.",
    fullDescription:
      "When I set out to learn Rust properly, I turned the roadmap.sh Rust roadmap into the course I wished existed: 68 lessons across 15 sections, from ownership and lifetimes to async Tokio, macros and a networking track ending in a multi-room chat server. It is plain HTML, CSS and vanilla ES-module JavaScript with zero dependencies. More than 400 Rust examples are editable and runnable — Run sends the code to the official Rust Playground and shows the compiler output inline — and every example is machine-verified against the real compiler in CI, with flags for code that intentionally fails to compile. 22 step-through visualizations animate ownership moves, borrow timelines, memory layout and the async executor.",
    icon: FaBookOpen,
    tint: "#b0530a",
    cover: "/projects/rust-learnings/home.png",
    platform: "Web",
    techStack: ["JavaScript", "HTML", "CSS", "Rust"],
    githubUrl: "https://github.com/JasperRosales/rust-learnings",
    liveUrl: "https://jasperrosales.github.io/rust-learnings/",
    features: [
      "68 lessons in 15 sections, plus an 11-lesson networking and sockets track",
      "400+ editable examples that run against the real Rust Playground",
      "Every code block machine-verified in CI, including ones that must fail to compile",
      "22 step-through visualizations: ownership moves, borrow timelines, stack and heap",
      "Per-lesson exercises, quizzes and progress tracking with JSON export",
      "Search, light/dark themes, and no frameworks or build step",
    ],
  },
  {
    title: "Stratos",
    category: "Personal",
    tagline: "A mini cloud platform in a single Rust binary",
    description:
      "Deploy an app from a source directory and Stratos builds it, supervises the process, health-checks it, streams logs and tracks CPU and RAM.",
    fullDescription:
      "Stratos is a self-contained PaaS, like a tiny Heroku. Point it at a source directory and it auto-detects the stack — Node, Rust, Python or a static site — builds it, allocates a port and supervises the running process with auto-restart and graceful shutdown. A Docker driver can do the same job with auto-generated Dockerfiles. Health checks and CPU/RAM metrics run on a schedule, logs stream live over Server-Sent Events, and a full REST API with API-key auth ties it together, driven by a CLI: deploy, status, logs, stop, set-var. It is deployed for real on Render's free plan.",
    icon: FaCloud,
    tint: "#00a2c7",
    platform: "CLI",
    techStack: ["Rust", "Tokio", "Axum", "SQLite", "Docker"],
    githubUrl: "https://github.com/JasperRosales/stratos",
    liveUrl: "https://stratos-wydv.onrender.com",
    features: [
      "Auto-detected builds for Node, Rust, Python and static sites",
      "Process supervisor with auto-restart backoff, or a Docker driver that writes its own Dockerfiles",
      "Live log streaming over Server-Sent Events",
      "Health checks every 10s and CPU/RAM metrics every 5s, with 24h retention",
      "Multi-environment apps with masked environment variables",
      "Boot reconciliation that cleans up orphans after a server restart",
    ],
  },
  {
    title: "vfit",
    category: "Personal",
    tagline: "A virtual fitting room powered by my own ML pipeline",
    description:
      "A self-hosted virtual try-on API: send a photo of a person and a garment, get back them wearing it, with LoRA fine-tuning on your own photos.",
    fullDescription:
      "vfit is my machine learning model for virtual fitting, served as an API. It runs the open-weights FASHN VTON v1.5 diffusion model (~1B parameters) on GPUs rented by the second from Modal, scaling to zero when idle so the whole thing fits in free-tier credits. On top of the base model I built a LoRA fine-tuning pipeline in plain PyTorch — no PEFT library — that trains a personal adapter on your own photos, with pose and body parsing for dataset prep and a holdout evaluation that scores the adapter against the base model. A FastAPI service wraps it all behind a REST endpoint, with a TypeScript client for web and React Native.",
    icon: FaTshirt,
    tint: "#d6409f",
    platform: "API",
    techStack: ["Python", "PyTorch", "LoRA", "FastAPI", "Modal", "TypeScript"],
    githubUrl: "https://github.com/JasperRosales/vfit",
    features: [
      "Virtual try-on: person photo plus garment photo in, dressed result out",
      "From-scratch LoRA in plain PyTorch, injected into the model's attention layers",
      "Fine-tune a personal adapter from your own photos, on an L4 GPU by the second",
      "Holdout evaluation with side-by-side comparison grids and error reports",
      "Scales to zero on Modal: 1,000 training steps cost one to two GPU-hours",
      "TypeScript client library for web, Node and React Native",
    ],
  },
  {
    title: "AuthForge",
    category: "Personal",
    tagline: "A self-hosted Auth0 in one Rust service",
    description:
      "Authentication-as-a-service backend: apps register with it and get signup, login, JWTs, rotating refresh tokens, email verification and password reset.",
    fullDescription:
      "AuthForge is a multi-tenant auth server I built to learn how authentication systems really work under the hood. Each registered app gets an isolated user pool and audience-bound JWTs. Security is treated as a design problem, not an afterthought: Argon2id password hashing, 15-minute access tokens with single-use rotating refresh tokens whose reuse revokes the whole token family, zero-enumeration forgot-password responses, and timing-flattened login with a dummy hash for unknown users. It ships six documentation pages, including a security threat model.",
    icon: FaShieldAlt,
    tint: "#8e4ec6",
    platform: "API",
    techStack: ["Rust", "Axum", "PostgreSQL", "SQLx", "Argon2", "JWT"],
    githubUrl: "https://github.com/JasperRosales/authforge",
    features: [
      "Multi-tenancy: per-app user pools, secrets and audience-bound tokens",
      "Rotating single-use refresh tokens with reuse detection and family revocation",
      "Email verification and password reset with hashed, single-use tokens",
      "Zero-enumeration forgot-password and timing-flattened login",
      "Argon2id hashing and SHA-256-hashed tokens at rest",
      "A documented threat model and architecture guide",
    ],
  },
  {
    title: "GasNet",
    category: "Client",
    tagline: "Decision support and POS for an LPG distributor",
    description:
      "An admin dashboard and staff point-of-sale for CJG LPG Trading, with AI insights on sales and inventory.",
    fullDescription:
      "GasNet runs day-to-day operations for CJG LPG Trading's cylinder distribution. Staff record sales and print receipts from the POS, while the admin dashboard tracks branches, inventory, transactions and sales targets. An analytics page uses Gemini to turn the numbers into sales recommendations.",
    icon: FaStore,
    tint: "#0091ff",
    cover: "/projects/gasnet/gn_admin_analytics.webp",
    platform: "Web",
    badge: "Client work",
    techStack: ["React", "TypeScript", "Vite", "Supabase", "Gemini API"],
    features: [
      "Staff POS with receipts and transaction history",
      "Branch dashboard with KPIs and sales targets",
      "AI-generated sales insights and recommendations",
      "Inventory, product catalog, and report export",
    ],
  },
];
