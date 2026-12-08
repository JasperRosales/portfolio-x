// Client projects, in the order they appear under the Client filter.

import {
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
    techStack: ["React", "TypeScript", "Vite", "Supabase", "Gemini API"],
    features: [
      "Staff POS with receipts and transaction history",
      "Branch dashboard with KPIs and sales targets",
      "AI-generated sales insights and recommendations",
      "Inventory, product catalog, and report export",
    ],
  },
];
