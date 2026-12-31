import {
  BellIcon,
  CalendarCheckIcon,
  CodeIcon,
  DocumentCheckIcon,
  GaugeIcon,
  GavelIcon,
  GlobeIcon,
  GraduationCapIcon,
  HomeIcon,
  PanelsIcon,
  SendIcon,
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
      "I led the frontend of a real-time marketplace with live auctions, timed auctions and fixed-price sales.",
    shortDescription:
      "I led frontend for a real-time marketplace: live auctions, timed auctions and fixed price.",
    summary: "A real-time marketplace with live auctions, timed auctions and fixed-price sales.",
    shortSummary: "Live, timed and fixed-price sales in real time.",
    contributions: [
      {
        title: "Real-time bidding",
        description: "I kept bids, countdowns and chat in sync for every bidder with Socket.IO.",
        shortDescription: "Live bids and chat with Socket.IO.",
        icon: GavelIcon,
        iconClassName: "bg-[#ffe594]",
      },
      {
        title: "Notifications & PWA",
        description: "I built an installable PWA with push notifications through Firebase.",
        shortDescription: "Push notifications with Firebase.",
        icon: BellIcon,
        iconClassName: "bg-[#cfe8ff]",
      },
    ],
    technologies: [
      "next-js",
      "react",
      "socket-io",
      "fcm",
      "pwa",
      "typescript",
      "websockets",
      "shadcn-ui",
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
      "I built the booking and payment flow, from live mentor availability to Stripe checkout, in Next.js.",
    shortDescription: "I built the booking and Stripe payment flow in Next.js.",
    summary: "A mentor booking platform with live availability and Stripe checkout.",
    shortSummary: "Mentor booking and Stripe checkout.",
    contributions: [
      {
        title: "Booking engine",
        description: "I joined mentor availability, sign-in and Stripe payments in one flow.",
        shortDescription: "Availability and Stripe in one flow.",
        icon: CalendarCheckIcon,
        iconClassName: "bg-[#c0f1de]",
      },
      {
        title: "Performance",
        description: "I cut load time by 60% with server rendering, code splitting and caching.",
        shortDescription: "60% faster with SSR and caching.",
        icon: GaugeIcon,
        iconClassName: "bg-[#ffde92]",
      },
    ],
    technologies: [
      "next-js",
      "react",
      "stripe",
      "typescript",
      "tanstack-query",
      "ssr",
      "i18next",
      "rest-apis",
      "seo",
    ],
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
      "I built the university application system and the filters that lead students to the right program.",
    shortDescription: "I built the university application and program filtering systems.",
    summary: "University applications and program filters for international students.",
    shortSummary: "University applications and filters.",
    contributions: [
      {
        title: "Filtering system",
        description: "I built filters by country, university and major, in several languages.",
        shortDescription: "By country, university and major.",
        icon: GraduationCapIcon,
        iconClassName: "bg-[#d2e3ff]",
      },
      {
        title: "Application system",
        description: "I built the forms with Formik, Yup validation and document uploads.",
        shortDescription: "Validated forms and file uploads.",
        icon: DocumentCheckIcon,
        iconClassName: "bg-[#fad4e5]",
      },
    ],
    technologies: [
      "next-js",
      "react",
      "typescript",
      "redux-toolkit",
      "i18next",
      "ssr",
      "rest-apis",
    ],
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
      "I led the frontend of a property platform with filtered search, rental applications and live alerts.",
    shortDescription: "I led the frontend of a property search and rental platform.",
    summary: "A property platform with filtered search, rentals and live alerts.",
    shortSummary: "Filtered search and live alerts.",
    contributions: [
      {
        title: "Property search",
        description: "I built filters by area and property type, for sale, rent and exchange.",
        shortDescription: "Filters by area and type.",
        icon: HomeIcon,
        iconClassName: "bg-[#ffdad1]",
      },
      {
        title: "Notifications & PWA",
        description: "I built an installable PWA with real-time property alerts through Firebase.",
        shortDescription: "Live alerts with Firebase.",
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
  {
    id: "doueh-admin",
    name: "Doueh Admin",
    company: "Leaderline",
    field: "Admin dashboard",
    url: "https://admin.doueh.com/",
    domain: "admin.doueh.com",
    description:
      "I built the React dashboard that runs the Doueh marketplace, with live auction monitoring over Socket.IO.",
    shortDescription: "I built a real-time React dashboard that runs the Doueh marketplace.",
    summary: "A real-time React dashboard for auctions, orders, sellers and roles.",
    shortSummary: "Real-time auctions, orders and roles.",
    contributions: [
      {
        title: "Live monitoring",
        description: "I streamed hall status, viewers and countdowns to admins with Socket.IO.",
        shortDescription: "Live halls with Socket.IO.",
        icon: GavelIcon,
        iconClassName: "bg-[#ffe594]",
      },
      {
        title: "Data at scale",
        description: "I built server-side tables with TanStack Query, filters and CSV export.",
        shortDescription: "Server-side tables and CSV export.",
        icon: PanelsIcon,
        iconClassName: "bg-[#cfe8ff]",
      },
    ],
    technologies: [
      "react",
      "socket-io",
      "tanstack-query",
      "tailwind-css",
      "axios",
      "i18next",
      "rest-apis",
    ],
    accentClassName: "bg-sky",
    posterClassName: "from-[#16223b] via-[#7f9cc9] to-[#2b3c5c]",
    glowClassName: "[--project-glow:#4a6ba3] [--project-glow-alt:#9db6dd]",
    desktopHeight: 690,
    mobileHeight: 829,
  },
  {
    id: "daam",
    name: "Daam",
    company: "Freelance",
    field: "Nonprofit website",
    url: "https://daam.org.sa/",
    domain: "daam.org.sa",
    description:
      "I extended an Arabic nonprofit website with responsive RTL layouts and interactive JavaScript sections.",
    shortDescription: "I extended an Arabic website with RTL layouts and JavaScript sections.",
    summary: "An Arabic website with responsive RTL layouts and interactive sections.",
    shortSummary: "Responsive RTL and interactive sections.",
    contributions: [
      {
        title: "Responsive RTL",
        description: "I built right-to-left layouts with CSS Grid, from phones to wide screens.",
        shortDescription: "RTL layouts with CSS Grid.",
        icon: GlobeIcon,
        iconClassName: "bg-[#c0f1de]",
      },
      {
        title: "Interactive UI",
        description: "I built the hero slider, report cards and scores with JavaScript and jQuery.",
        shortDescription: "Slider and scores in JavaScript.",
        icon: CodeIcon,
        iconClassName: "bg-[#ffde92]",
      },
    ],
    technologies: ["javascript", "jquery", "html5", "css3"],
    accentClassName: "bg-mint",
    posterClassName: "from-[#0f2a25] via-[#d9a04a] to-[#1c3f37]",
    glowClassName: "[--project-glow:#e08430] [--project-glow-alt:#f0cd68]",
    desktopHeight: 705,
    mobileHeight: 829,
  },
  {
    id: "easy-media",
    name: "Easy Media",
    company: "Easy Media Agency",
    field: "Landing page",
    url: "https://easymedia.agency/ar/home",
    domain: "easymedia.agency",
    description:
      "I built a bilingual, SEO-ready landing page with RTL and LTR layouts and its own visitor analytics.",
    shortDescription: "I built a bilingual, SEO-ready landing page with visitor analytics.",
    summary: "A bilingual, SEO-ready landing page with its own visitor analytics.",
    shortSummary: "Bilingual, SEO-ready landing page.",
    contributions: [
      {
        title: "Bilingual SEO",
        description:
          "I set hreflang and Open Graph tags for each language, with RTL and LTR pages.",
        shortDescription: "hreflang tags, RTL and LTR.",
        icon: GlobeIcon,
        iconClassName: "bg-[#d2e3ff]",
      },
      {
        title: "Visitor analytics",
        description: "I tracked each visit by source, device and browser to measure campaigns.",
        shortDescription: "Visits by source and device.",
        icon: GaugeIcon,
        iconClassName: "bg-[#fad4e5]",
      },
    ],
    technologies: ["react", "next-js", "javascript", "bootstrap", "seo", "html5", "css3"],
    accentClassName: "bg-butter",
    posterClassName: "from-[#2c2c2e] via-[#e2563a] to-[#3a3636]",
    glowClassName: "[--project-glow:#e33517] [--project-glow-alt:#ff9a7a]",
    desktopHeight: 705,
    mobileHeight: 829,
  },
  {
    id: "jm-group",
    name: "JM Group",
    company: "Freelance",
    field: "Corporate website",
    url: "https://jmgroupkw.com/",
    domain: "jmgroupkw.com",
    description:
      "I built a bilingual React app with client-side routing, animated pages and CV uploads to a REST API.",
    shortDescription: "I built a bilingual React app with routing and CV uploads to an API.",
    summary: "A bilingual React app with animated pages, careers and CV uploads.",
    shortSummary: "Bilingual React app with CV uploads.",
    contributions: [
      {
        title: "Bilingual app",
        description: "I switched language and text direction across every page with i18next.",
        shortDescription: "Arabic and English with i18next.",
        icon: GlobeIcon,
        iconClassName: "bg-[#ffdad1]",
      },
      {
        title: "Careers and API",
        description: "I sent applications with CV files to a REST API using Axios.",
        shortDescription: "CV uploads with Axios.",
        icon: SendIcon,
        iconClassName: "bg-[#cdf0e4]",
      },
    ],
    technologies: ["react", "next-js", "node-js", "javascript", "i18next", "axios", "rest-apis"],
    accentClassName: "bg-rose",
    posterClassName: "from-[#1d1d1f] via-[#b99a5b] to-[#35332f]",
    glowClassName: "[--project-glow:#b8954f] [--project-glow-alt:#d9c08c]",
    desktopHeight: 705,
    mobileHeight: 829,
  },
];
