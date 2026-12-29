import {
  BellIcon,
  CalendarCheckIcon,
  DocumentCheckIcon,
  GaugeIcon,
  GavelIcon,
  GraduationCapIcon,
  HomeIcon,
  PanelsIcon,
} from "@/constants/icons/global";
import type { IconComponent } from "@/constants/icons/types";
import type { Technology } from "@/constants/technologies";

export interface Contribution {
  title: string;
  description: string;
  /** Used on phones. */
  shortDescription: string;
  icon: IconComponent;
  iconClassName: string;
}

export interface Project {
  id: string;
  name: string;
  company: string;
  field: string;
  url: string;
  domain: string;
  description: string;
  shortDescription: string;
  /** Used in the Cards view. */
  summary: string;
  shortSummary: string;
  contributions: readonly Contribution[];
  technologies: readonly Technology[];
  /** The project's pastel: the link and the paper tape. */
  accentClassName: string;
  posterClassName: string;
  /** Sets the colors of `bg-project-glow`. */
  glowClassName: string;
  desktopHeight: number;
  mobileHeight: number;
}

export const projects: readonly Project[] = [
  {
    id: "doueh",
    name: "Doueh",
    company: "Leaderline",
    field: "Live auctions",
    url: "https://doueh.com/ar",
    domain: "doueh.com",
    description:
      "I led frontend development for a bilingual marketplace where buyers bid live and sellers manage orders.",
    shortDescription: "I led frontend development for a bilingual marketplace for live auctions.",
    summary: "Live auctions with real-time bids, buyer messaging and seller dashboards.",
    shortSummary: "Live bids, chat and seller dashboards.",
    contributions: [
      {
        title: "Live auctions",
        description: "I kept bids, countdowns and chat in sync with Socket.IO.",
        shortDescription: "Live bids and chat with Socket.IO.",
        icon: GavelIcon,
        iconClassName: "bg-[#ffe594]",
      },
      {
        title: "Seller tools",
        description: "I built seller dashboards for orders and sales, plus multi-vendor checkout.",
        shortDescription: "Sales dashboards and checkout.",
        icon: PanelsIcon,
        iconClassName: "bg-[#cfe8ff]",
      },
    ],
    technologies: [
      "next-js",
      "react",
      "typescript",
      "socket-io",
      "shadcn-ui",
      "websockets",
      "fcm",
      "pwa",
      "ssr",
      "jwt",
      "otp",
    ],
    accentClassName: "bg-sky",
    posterClassName: "from-[#142038] via-[#b3956e] to-[#293b57]",
    glowClassName: "[--project-glow:#c69a51] [--project-glow-alt:#37527e]",
    desktopHeight: 705,
    mobileHeight: 829,
  },
  {
    id: "iknowly-mentors",
    name: "iKnowly Mentors",
    company: "iKnowly",
    field: "Mentor booking",
    url: "https://www.iknowly.com/",
    domain: "iknowly.com",
    description:
      "I built the journey from finding a mentor to booking a live session and paying through Stripe.",
    shortDescription: "I built a platform for finding mentors and booking paid sessions.",
    summary: "Mentor discovery, session booking and secure payments with Stripe.",
    shortSummary: "Mentor booking and Stripe payments.",
    contributions: [
      {
        title: "Booking",
        description:
          "I linked mentor availability, sign-in and Stripe payments in one booking flow.",
        shortDescription: "Live availability and Stripe checkout.",
        icon: CalendarCheckIcon,
        iconClassName: "bg-[#c0f1de]",
      },
      {
        title: "Performance",
        description: "I cut load time by 60% with server rendering, code splitting and caching.",
        shortDescription: "60% less load time with SSR and caching.",
        icon: GaugeIcon,
        iconClassName: "bg-[#ffde92]",
      },
    ],
    technologies: ["react", "next-js", "typescript", "stripe", "ssr", "rest-apis", "seo"],
    accentClassName: "bg-mint",
    posterClassName: "from-[#100f14] via-[#d8652b] to-[#29222a]",
    glowClassName: "[--project-glow:#ff7f3a] [--project-glow-alt:#ffad62]",
    desktopHeight: 705,
    mobileHeight: 829,
  },
  {
    id: "united-education",
    name: "United Education",
    company: "United Education",
    field: "University search",
    url: "https://unitededucation.com/",
    domain: "unitededucation.com",
    description:
      "I helped international students find a university, apply online and look for nearby housing.",
    shortDescription:
      "I helped students find universities, apply online and explore nearby housing.",
    summary: "Multilingual search for universities, student housing and applications.",
    shortSummary: "University search and applications.",
    contributions: [
      {
        title: "Program search",
        description: "I built multilingual filters for study programs and housing with i18next.",
        shortDescription: "Multilingual study and housing filters.",
        icon: GraduationCapIcon,
        iconClassName: "bg-[#d2e3ff]",
      },
      {
        title: "Applications",
        description: "I connected student applications and admin workflows to REST APIs.",
        shortDescription: "Student forms linked to REST APIs.",
        icon: DocumentCheckIcon,
        iconClassName: "bg-[#fad4e5]",
      },
    ],
    technologies: ["next-js", "react", "typescript", "i18next", "ssr", "rest-apis"],
    accentClassName: "bg-butter",
    posterClassName: "from-[#122d72] via-[#779ee4] to-[#1c408c]",
    glowClassName: "[--project-glow:#3370e4] [--project-glow-alt:#659df4]",
    desktopHeight: 759,
    mobileHeight: 844,
  },
  {
    id: "mishnis-real-estate",
    name: "Mishnis Real Estate",
    company: "Easy Media Agency",
    field: "Property search",
    url: "https://mishnis.net/",
    domain: "mishnis.net",
    description:
      "I led frontend development for a property platform that takes renters from search to application.",
    shortDescription: "I led frontend development for a property search and rental platform.",
    summary: "Property search and applications with real-time alerts in Kuwait.",
    shortSummary: "Property search and live alerts.",
    contributions: [
      {
        title: "Property search",
        description: "I built responsive listings and connected sign-in to rental applications.",
        shortDescription: "Listing filters and rental applications.",
        icon: HomeIcon,
        iconClassName: "bg-[#ffdad1]",
      },
      {
        title: "Notifications",
        description: "I added PWA installation and real-time property alerts through Firebase.",
        shortDescription: "Live property alerts with Firebase.",
        icon: BellIcon,
        iconClassName: "bg-[#cdf0e4]",
      },
    ],
    technologies: [
      "react",
      "javascript",
      "typescript",
      "redux-toolkit",
      "html5",
      "css3",
      "jwt",
      "rest-apis",
      "pwa",
      "firebase",
    ],
    accentClassName: "bg-rose",
    posterClassName: "from-[#004141] via-[#54b8ae] to-[#146d72]",
    glowClassName: "[--project-glow:#0a9d93] [--project-glow-alt:#4fc0b2]",
    desktopHeight: 705,
    mobileHeight: 829,
  },
];
