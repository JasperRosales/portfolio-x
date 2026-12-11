import type { Project } from "./projects";

type ProjectTitle = Project["title"];

export interface ProjectImageDetail {
  imageSrc: string;
  imageAlt: string;
  imageDescription: string;
}

export interface ProjectDetail {
  imageGallery: ProjectImageDetail[];
}

export const projectDetails: Partial<Record<ProjectTitle, ProjectDetail>> = {
  "Script Doctor": {
    imageGallery: [
      {
        imageSrc: "/projects/script-doctor/05_home_ready.webp",
        imageAlt: "Script Doctor home screen",
        imageDescription: "Home screen, ready to scan a handwritten prescription from the camera or photos.",
      },
      {
        imageSrc: "/projects/script-doctor/08_result_top.webp",
        imageAlt: "Script Doctor scan result",
        imageDescription: "A scan result with the overall risk banner, each medication's confidence, and the safety flags it raised.",
      },
      {
        imageSrc: "/projects/script-doctor/10_history.webp",
        imageAlt: "Script Doctor history",
        imageDescription: "Past scans are kept on the device so they can be checked again later.",
      },
    ],
  },
  "Quack Overflow": {
    imageGallery: [
      {
        imageSrc: "/projects/quack-overflow/1-landing.webp",
        imageAlt: "Quack Overflow landing page",
        imageDescription: "The landing page introducing Quack, the duck that only asks questions.",
      },
      {
        imageSrc: "/projects/quack-overflow/2-debug-conversation.webp",
        imageAlt: "Debugging conversation",
        imageDescription: "A debugging session: the code editor on one side and Quack's questions on the other.",
      },
      {
        imageSrc: "/projects/quack-overflow/3-hint-level-3.webp",
        imageAlt: "Hint ladder level 3",
        imageDescription: "At hint level 3 Quack highlights the exact line in the editor, but still never writes the fix.",
      },
      {
        imageSrc: "/projects/quack-overflow/4-journal.webp",
        imageAlt: "Bug journal",
        imageDescription: "The bug journal groups solved bugs by category and points out repeat mistakes.",
      },
    ],
  },
  "Astra": {
    imageGallery: [
      {
        imageSrc: "/projects/astra/desktop-sky.webp",
        imageAlt: "Astra night sky",
        imageDescription: "A sample sky where journal entries form labelled constellations.",
      },
      {
        imageSrc: "/projects/astra/desktop-entry.webp",
        imageAlt: "Astra entry view",
        imageDescription: "Opening a star shows the journal entry behind it.",
      },
      {
        imageSrc: "/projects/astra/desktop-form.webp",
        imageAlt: "Astra new entry form",
        imageDescription: "Writing a new entry: mood sets the colour, importance sets the brightness.",
      },
    ],
  },
  "Flori": {
    imageGallery: [
      {
        imageSrc: "/projects/flori/home.webp",
        imageAlt: "Flori home page",
        imageDescription: "The garden: search 120 flowers by name, colour, or meaning.",
      },
    ],
  },
  EquipLink: {
    imageGallery: [
      {
        imageSrc: "/projects/equiplink/login.webp",
        imageAlt: "EquipLink sign-in screen",
        imageDescription: "The sign-in screen. Every account maps to one of five roles, from borrower to campus director.",
      },
      {
        imageSrc: "/projects/equiplink/dashboard.webp",
        imageAlt: "EquipLink dashboard",
        imageDescription: "The staff dashboard: equipment counts, request queues and recent borrowing activity at a glance.",
      },
      {
        imageSrc: "/projects/equiplink/inventory.webp",
        imageAlt: "EquipLink equipment inventory",
        imageDescription: "The equipment inventory with availability status, condition and category filtering.",
      },
      {
        imageSrc: "/projects/equiplink/requests.webp",
        imageAlt: "EquipLink borrowing requests",
        imageDescription: "The borrowing request queue, where ICT and facility staff check availability and assign quantities.",
      },
      {
        imageSrc: "/projects/equiplink/transaction-history.webp",
        imageAlt: "EquipLink transaction history",
        imageDescription: "The transaction history of completed loans, with release and return condition records for reporting.",
      },
    ],
  },
  TalkCare: {
    imageGallery: [
      {
        imageSrc: "/projects/annabelle/welcome.webp",
        imageAlt: "TalkCare landing page",
        imageDescription: "The landing page introducing TalkCare's two service channels: JusticeCare legal support and ThoMatt mental health.",
      },
      {
        imageSrc: "/projects/annabelle/dashboard.webp",
        imageAlt: "TalkCare client dashboard",
        imageDescription: "The client dashboard: pending reports, upcoming sessions and notifications at a glance.",
      },
      {
        imageSrc: "/projects/annabelle/chat.webp",
        imageAlt: "TalkCare chat",
        imageDescription: "A JusticeCare chat with an assigned attorney, with photo attachments and an auto-reply while they wait.",
      },
      {
        imageSrc: "/projects/annabelle/services.webp",
        imageAlt: "TalkCare services",
        imageDescription: "The services screen, where clients pick a channel and start a report or book a session.",
      },
    ],
  },
};
