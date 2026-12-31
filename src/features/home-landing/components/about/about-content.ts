export const aboutSummary = {
  eyebrow: "Professional summary",
  /** Phones show only the first part of the heading. */
  heading: "5+ years in full-stack",
  headingEnd: "engineering.",
  /** Below the lg breakpoint, readers get one short sentence instead of the paragraphs. */
  shortDescription:
    "I help businesses build, scale and improve digital products and business systems.",
  paragraphs: [
    "I’m a Senior Full-Stack Engineer. I help businesses build, scale and improve digital products and business systems with React, Next.js, TypeScript and Express.js.",
    "I develop backend services and responsive interfaces, and I’ve built 8+ applications across several industries with teams in four countries.",
  ],
  location: "Giza, Egypt",
  resume: {
    href: "/mohamed-hamdy-cv.pdf",
    fileName: "Mohamed-Hamdy-CV.pdf",
  },
} as const;

export const aboutStory = {
  /** The recording's path under public, such as "/audio/my-story.mp3". The player works once it is set. */
  src: null as string | null,
  /** Shown in seconds until the recording loads and reports its own length. */
  duration: 40,
  label: "Listen to my story",
  shortLabel: "My story",
  pendingLabel: "Coming soon",
  shortPendingLabel: "Soon",
  /** Heights of the waveform bars in Figma, on wide screens and on phones. */
  bars: [
    3, 16, 6, 5, 6, 9, 16, 7, 15, 4, 3, 6, 12, 14, 10, 13, 4, 5, 5, 15, 12, 12, 11, 4, 7, 3, 17, 9,
    13, 8, 3, 9, 6, 18, 5, 13, 6, 4, 9, 9, 17, 4, 12, 4, 6, 9, 12, 16, 7, 11, 3, 9, 8, 15, 13, 9, 8,
    3, 11, 5, 17, 10, 10, 6, 5,
  ],
  shortBars: [
    3, 12, 5, 4, 5, 7, 12, 5, 11, 4, 3, 5, 9, 11, 8, 10, 3, 4, 4, 11, 9, 9, 8, 4, 6, 3, 12, 7, 10,
    6,
  ],
};

export interface Experience {
  id: string;
  company: string;
  /** Fits the small tabs on phones. */
  shortCompany: string;
  years: string;
  shortYears: string;
  period: string;
  location: string;
  role: string;
  description: string;
  /** The Figma illustration, drawn at 416 × 136 and exported at three times that size. */
  image: `/images/experience/${string}.avif`;
}

/** Newest first. */
export const experiences: readonly Experience[] = [
  {
    id: "leaderline",
    company: "Leaderline",
    shortCompany: "Leaderline",
    years: "2026 – Present",
    shortYears: "2026 – Now",
    period: "Jan 2026 – Present",
    location: "Saudi Arabia",
    role: "Senior Frontend Engineer",
    description:
      "I lead frontend architecture for Doueh and build live messaging and role-based dashboards.",
    image: "/images/experience/leaderline.avif",
  },
  {
    id: "iknowly",
    company: "iKnowly",
    shortCompany: "iKnowly",
    years: "2024 – 2025",
    shortYears: "2024 – 25",
    period: "May 2024 – Oct 2025",
    location: "Germany",
    role: "Senior Frontend Engineer",
    description:
      "I cut load time by 60% on a mentor booking platform using SSR, caching and code splitting.",
    image: "/images/experience/iknowly.avif",
  },
  {
    id: "united-education",
    company: "United Education",
    shortCompany: "United Edu.",
    years: "2023 – 2024",
    shortYears: "2023 – 24",
    period: "Oct 2023 – Apr 2024",
    location: "Turkey",
    role: "Mid-Level Frontend Developer",
    description:
      "I built multilingual tools for students to apply to universities and find housing.",
    image: "/images/experience/united-education.avif",
  },
  {
    id: "easy-media",
    company: "Easy Media Agency",
    shortCompany: "Easy Media",
    years: "2021 – 2023",
    shortYears: "2021 – 23",
    period: "Mar 2021 – Sep 2023",
    location: "Kuwait",
    role: "Junior Frontend Developer",
    description:
      "I shipped 8+ React apps, including a property search platform with real-time alerts.",
    image: "/images/experience/easy-media.avif",
  },
  {
    id: "mostaql",
    company: "Mostaql",
    shortCompany: "Mostaql",
    years: "2020",
    shortYears: "2020",
    period: "Started Nov 2020",
    location: "Freelance",
    role: "Freelance Frontend Developer",
    description:
      "I built custom React apps, landing pages and dashboards while maintaining a 5-star rating.",
    image: "/images/experience/mostaql.avif",
  },
];
