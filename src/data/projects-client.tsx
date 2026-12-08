// Client projects, in the order they appear under the Client filter.

import {
  FaMonument,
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
    title: "Aevora",
    category: "Client",
    tagline: "Cemetery management with a 3D plot map",
    description:
      "A full-stack cemetery management system: a staff dashboard for plots, reservations, payments and agreements, and a mobile-first portal where families reserve a plot.",
    fullDescription:
      "Aevora runs a cemetery's day-to-day work in one app. Staff get a desktop dashboard for reservations, clients, payments, agreements and reports, plus a cemetery map generated from the plot records: in 3D with three.js or flat in 2D, with its own park layout for each cemetery and a builder that lays out a whole block of plots at once. Families use a mobile-first portal to browse available plots on the map, reserve one, pay or upload proof, and follow their reservations and documents. The React app talks to a Hono API deployed as a Neon Function beside its Postgres database, with Neon Auth for sign-in and object storage for reservation documents.",
    icon: FaMonument,
    tint: "#7d8b5e",
    platform: "Web",
    badge: "Client work",
    isPrivate: true,
    techStack: ["React", "TypeScript", "three.js", "Hono", "Neon Postgres", "Drizzle"],
    liveUrl: "https://aevora-iota.vercel.app",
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
