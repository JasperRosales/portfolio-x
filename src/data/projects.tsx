import type { IconType } from "react-icons";
import { hackathonProjects } from "./projects-hackathon";
import { personalProjects } from "./projects-personal";
import { clientProjects } from "./projects-client";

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


// One file per category; the Projects section shows one category at a time.
export const projects: Project[] = [...hackathonProjects, ...personalProjects, ...clientProjects];

// My favourite builds, in the order they appear under the Favorites filter.
export const favoriteTitles = ["Tether", "Freeway", "Isha", "Zoih"];
