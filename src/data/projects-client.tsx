// Client projects, in the order they appear under the Client filter.

import {
  FaBoxOpen,
  FaHeartbeat,
  FaLeaf,
  FaMonument,
  FaSeedling,
  FaStore,
} from "react-icons/fa";
import type { Project } from "./projects";

export const clientProjects: Project[] = [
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
    isPrivate: true,
    techStack: ["React", "TypeScript", "Vite", "Supabase", "Gemini API"],
    features: [
      "Staff POS with receipts and transaction history",
      "Branch dashboard with KPIs and sales targets",
      "AI-generated sales insights and recommendations",
      "Inventory, product catalog, and report export",
    ],
  },
  {
    title: "EquipLink",
    category: "Client",
    tagline: "Campus equipment borrowing, from request to return",
    description:
      "A desktop system for campus equipment borrowing: request submission, multi-level approvals, release and condition inspection, and transaction history.",
    fullDescription:
      "EquipLink manages the whole life of a campus equipment loan. Borrowers browse available equipment and submit a request with the venue, event date, time, purpose and the items they need. ICT and Facility staff check availability and assign quantities, then the request moves up through admin review and a final Campus Director approval before the equipment is released — with its condition recorded at release and again at return, so damaged or missing items are caught and logged. Every completed loan lands in a transaction history for monitoring and reporting.",
    icon: FaBoxOpen,
    tint: "#7a1f3d",
    cover: "/projects/equiplink/dashboard.webp",
    platform: "Desktop",
    badge: "Client work",
    techStack: ["Java", "Swing", "FlatLaf", "PostgreSQL"],
    githubUrl: "https://github.com/JasperRosales/EQUIPLINK",
    features: [
      "Five roles: borrower, ICT staff, facility staff, admin and campus director",
      "Borrowing requests with venue, schedule, purpose and equipment quantities",
      "Multi-level approval: staff processing, admin review, campus director sign-off",
      "Condition recorded at release and return, with damage and missing-item tracking",
      "Equipment availability updates and transaction history for reporting",
    ],
  },
  {
    title: "TalkCare",
    category: "Client",
    tagline: "Mental health and justice support, on the desktop",
    description:
      "A JavaFX desktop client for the TalkCare platform: report a concern, chat with professionals, book sessions and track requests — built for clients, attorneys, psychiatrists and admins.",
    fullDescription:
      "TalkCare connects people who need help with the professionals who provide it. Clients pick a channel — JusticeCare for legal rights and victim support, ThoMatt for mental health consultation — and chat with an assigned professional, with photo attachments and an auto-reply while they wait. The app covers the full journey: landing and registration with ID verification, reporting a concern, booking sessions, notifications and activity history, and an admin dashboard that reviews pending requests, activity and schedules. Sign-in is role-based, with separate portals for clients, attorneys, psychiatrists and administrators. The window is a JavaFX WebView showing pure HTML and CSS — every behaviour is Java, wired through a data-action attribute router with no JavaScript in the UI — and all data comes from a separate TalkCare API over HTTP.",
    icon: FaHeartbeat,
    tint: "#23492d",
    cover: "/projects/annabelle/welcome.webp",
    platform: "Desktop",
    badge: "Client work",
    techStack: ["Java", "JavaFX", "WebView", "HTML/CSS", "REST API"],
    githubUrl: "https://github.com/JasperRosales/annabelle",
    features: [
      "Two service channels: JusticeCare legal support and ThoMatt mental health",
      "Chat with auto-reply, photo attachments and verified professional profiles",
      "ID verification on sign-up, with a pending-review screen",
      "Report a concern, session booking and notification history",
      "Admin dashboard with pending requests, activity and schedules",
      "Role-based portals for client, attorney, psychiatrist and admin",
    ],
  },
  {
    title: "Radix",
    category: "Client",
    tagline: "Philippine government requirements, traced to the root",
    description:
      "A desktop app that traces government service requirements back through their prerequisites as a dependency tree, explains the order to get them, and tracks each applicant's progress.",
    fullDescription:
      "Applying for a UMID card means having an SS number, which means having a PSA birth certificate — which you may have to replace with a baptismal certificate. Radix stores those relationships as a dependency graph across 14 services from five agencies (PSA, NBI, SSS, PhilHealth and Pag-IBIG), works out the order that fits each applicant's situation, and explains how it got there with a 'Why this order' breakdown of every decision. Requirements can be conditional — answered by situation questions — or covered by alternatives, where having any one accepted document is enough. Progress is tracked in folders per service, with shared requirement records syncing across every folder that needs them. For staff, there is an editor for services and requirements, a per-service review cycle with update history and reminders, roles and permissions, and a hash-chained activity log. Built with Kotlin and Compose Multiplatform, packaged as a Windows MSI.",
    icon: FaSeedling,
    tint: "#204858",
    cover: "/projects/radix/home.webp",
    platform: "Desktop",
    badge: "Client work",
    techStack: ["Kotlin", "Compose Desktop", "SQLite", "PDFBox"],
    githubUrl: "https://github.com/JasperRosales/radix",
    features: [
      "Dependency graph that traces each requirement to its root document",
      "'Why this order': the algorithm's steps explained with every decision named",
      "Conditional requirements decided by situation questions, and OR alternatives",
      "Folders per service with checklists in stages, tree view and PDF export",
      "Staff tools: editors, review cycle with reminders, update history and roles",
      "Hash-chained activity log and a measured ISO/IEC 25010 evaluation",
    ],
  },
  {
    title: "AgriTourism PH",
    category: "Client",
    tagline: "Farm tours, fruit picking and a farmer's marketplace",
    description:
      "A Kotlin Compose desktop app for Philippine agritourism: book farm tours and fruit-picking, shop a marketplace with stock limits, and let farmers manage their own tours, produce and orders.",
    fullDescription:
      "AgriTourism Philippines brings farm tourism into one desktop app. Guests browse the catalogue without an account; tourists book farm tours and fruit-picking experiences with pay-at-the-farm checkout, printable tickets and receipts, rescheduling and gate check-in. The marketplace sells farm produce with stock limits and cash-on-delivery orders in a four-step checkout, and stock reservation and order persistence commit as one SQLite transaction. Farmers manage their own listings, tours, produce and orders — confirming or cancelling with automatic stock restoration — and tell their story on a profile with cover photos. Admins manage platform-wide listings and accounts, with a registration-growth dashboard, all behind role-based access with PBKDF2-hashed passwords and admin credentials supplied only through the environment. A Kotlin Compose port of an earlier React/Electron build, packaged as signed Windows installers via CI.",
    icon: FaLeaf,
    tint: "#3a7d44",
    cover: "/projects/agritourism/home.webp",
    platform: "Desktop",
    badge: "Client work",
    techStack: ["Kotlin", "Compose Desktop", "SQLite", "Gradle"],
    githubUrl: "https://github.com/JasperRosales/desktop-app-oop",
    features: [
      "Farm tour and fruit-picking bookings with tickets, receipts and check-in",
      "Marketplace with stock limits, 4-step checkout and cash on delivery",
      "Farmer accounts: own tours, produce, orders, stories and cover photos",
      "No double bookings — enforced by a unique index as well as the app",
      "Reviews, wishlists, notifications and printable receipts",
      "Role-based access with PBKDF2 hashes and env-only admin credentials",
    ],
  },
  {
    title: "Aevora",
    category: "Client",
    tagline: "Cemetery management with a 3D plot map",
    description:
      "A full-stack cemetery management system: a staff dashboard for plots, reservations, payments and agreements, and a mobile-first portal where families reserve a plot.",
    fullDescription:
      "Aevora runs a cemetery's day-to-day work in one app. Staff get a desktop dashboard for reservations, clients, payments, agreements and reports, plus a cemetery map generated from the plot records: in 3D with three.js or flat in 2D, with its own park layout for each cemetery and a builder that lays out a whole block of plots at once. Families use a mobile-first portal to browse available plots on the map, reserve one, pay or upload proof, and follow their reservations and documents. The React app talks to a Hono API deployed as a Neon Function beside its Postgres database, with Neon Auth for sign-in and object storage for reservation documents.",
    icon: FaMonument,
    tint: "#7d8b5e",
    cover: "/projects/aevora/map.webp",
    platform: "Web",
    badge: "Client work",
    isPrivate: true,
    techStack: ["React", "TypeScript", "three.js", "Hono", "Neon Postgres", "Drizzle"],
    features: [
      "3D and 2D cemetery map generated from the plot records, with a layout per cemetery",
      "Plot-grid builder: whole sections of rows and columns with a shared type, size and price",
      "Reservations, clients, payments and agreements, with document uploads",
      "Mobile-first client portal to browse, reserve and pay for a plot",
      "Database-backed notifications and revenue reports",
      "Role-based sign-in for staff, admins and clients",
    ],
  },
];
