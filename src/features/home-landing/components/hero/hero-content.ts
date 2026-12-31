import { BrowserWindowIcon, NotepadIcon, OpenEnvelopeIcon } from "@/constants/icons/global";
import {
  CoreWebVitalsIcon,
  JavascriptIcon,
  NextJsIcon,
  NodeJsIcon,
  ReactIcon,
  SocketIoIcon,
  TanstackQueryIcon,
  TanstackStartIcon,
  TypescriptIcon,
  WebPushIcon,
} from "@/constants/icons/skills";
import type { IconComponent } from "@/constants/icons/types";

export const heroIntro = {
  greeting: "Hello!",
  /** The role in the site config, split so its middle word can roll. */
  role: {
    level: "Senior",
    focuses: [{ label: "Full-Stack" }, { label: "Frontend" }],
    title: "Engineer.",
  },
  /** The description, split so the years stand out in bold. */
  description: {
    start: "For",
    years: "5+ years,",
    end: "I’ve helped businesses build and scale digital products with React, Next.js, TypeScript and Express.js.",
  },
  /** The second sentence. It gets its own line on wide screens. */
  descriptionExtra:
    "I’ve built 8+ applications with teams in Germany, Türkiye, Saudi Arabia and Kuwait.",
} as const;

export interface HeroAction {
  title: string;
  description: string;
  href: `#${string}`;
  icon: IconComponent;
  /** Tailwind classes for the arrow's fill and the icon's pace. */
  arrowClassName: string;
  iconClassName: string;
  /** Phones have less room, and the dock already links to the section. */
  hiddenOnPhones?: boolean;
}

export const heroActions: readonly HeroAction[] = [
  {
    title: "Selected projects",
    description: "Explore the work I’ve shipped.",
    href: "#projects",
    icon: BrowserWindowIcon,
    arrowClassName: "bg-sky",
    iconClassName: "[--float-duration:1.72s]",
  },
  {
    title: "About me",
    description: "My experience, story and CV.",
    href: "#about",
    icon: NotepadIcon,
    arrowClassName: "bg-butter",
    iconClassName: "[--float-duration:1.2s]",
  },
  {
    title: "Get in touch",
    description: "Tell me what you have in mind.",
    href: "#contact",
    icon: OpenEnvelopeIcon,
    arrowClassName: "bg-mint",
    iconClassName: "[--float-duration:1.33s]",
    hiddenOnPhones: true,
  },
];

export interface HeroSkill {
  label: string;
  icon: IconComponent;
}

/** In the marquee's order. React Native shares the React mark. */
export const heroSkills: readonly HeroSkill[] = [
  { label: "React", icon: ReactIcon },
  { label: "Next.js", icon: NextJsIcon },
  { label: "TypeScript", icon: TypescriptIcon },
  { label: "JavaScript", icon: JavascriptIcon },
  { label: "Socket.IO", icon: SocketIoIcon },
  { label: "Web Push", icon: WebPushIcon },
  { label: "Core Web Vitals", icon: CoreWebVitalsIcon },
  { label: "TanStack Start", icon: TanstackStartIcon },
  { label: "TanStack Query", icon: TanstackQueryIcon },
  { label: "Node.js", icon: NodeJsIcon },
  { label: "React Native", icon: ReactIcon },
];
