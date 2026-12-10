// Hackathon projects, in the order they appear under the Hackathon filter.

import {
  FaPaw,
  FaPrescriptionBottleAlt,
  FaStar,
} from "react-icons/fa";
import { GiPlasticDuck } from "react-icons/gi";
import type { Project } from "./projects";

export const hackathonProjects: Project[] = [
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
    title: "PetPal",
    category: "Hackathon",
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
    badge: "Hackathon",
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
];
