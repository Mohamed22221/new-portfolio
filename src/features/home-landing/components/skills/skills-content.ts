import {
  DevopsIcon,
  MongodbIcon,
  NestjsIcon,
  NodeJsIcon,
  PostgresqlIcon,
} from "@/constants/icons/skills";
import type { IconComponent } from "@/constants/icons/types";
import type { Technology } from "@/constants/technologies";

export const skillsIntro = {
  title: "Behind the Interface",
  description:
    "I build frontends with React and Next.js, and APIs with Node.js, MongoDB and PostgreSQL. NestJS and deployment come next.",
  goal: "Go deeper on the backend",
} as const;

export interface BackendStep {
  name: string;
  icon: IconComponent;
  iconClassName: string;
  /** Skills in use now come first. */
  isInUse: boolean;
}

export const backendSteps: readonly BackendStep[] = [
  { name: "Node.js / Express", icon: NodeJsIcon, iconClassName: "text-[#339933]", isInUse: true },
  { name: "MongoDB", icon: MongodbIcon, iconClassName: "text-[#159652]", isInUse: true },
  { name: "PostgreSQL", icon: PostgresqlIcon, iconClassName: "text-[#346790]", isInUse: true },
  { name: "NestJS", icon: NestjsIcon, iconClassName: "text-[#e0234e]", isInUse: false },
  { name: "DevOps", icon: DevopsIcon, iconClassName: "text-[#654ac2]", isInUse: false },
];

export type TileTone = "white" | "sky" | "mint" | "butter" | "rose";

type SkillTile = readonly [technology: Technology, tone?: TileTone];

/** The columns of the wall, from left to right. Every column has the same number of tiles. */
export const skillColumns: readonly (readonly SkillTile[])[] = [
  [
    ["jwt"],
    ["unit-testing", "rose"],
    ["react", "sky"],
    ["tailwind-css"],
    ["axios"],
    ["zod", "mint"],
    ["ant-design"],
  ],
  [
    ["fcm", "sky"],
    ["chart-js"],
    ["next-js"],
    ["github"],
    ["web-vitals", "butter"],
    ["i18next"],
    ["firebase"],
  ],
  [
    ["git"],
    ["postgresql"],
    ["typescript"],
    ["node-js", "mint"],
    ["tanstack-start"],
    ["css3"],
    ["stripe", "rose"],
  ],
  [
    ["github-actions"],
    ["react-native", "mint"],
    ["javascript", "butter"],
    ["mongodb"],
    ["tanstack-query"],
    ["sass", "sky"],
    ["websockets"],
  ],
  [
    ["eslint", "butter"],
    ["rest-apis"],
    ["socket-io"],
    ["redux-toolkit"],
    ["zustand", "rose"],
    ["shadcn-ui"],
    ["ssr"],
  ],
  [
    ["prettier"],
    ["otp"],
    ["web-push"],
    ["html5", "sky"],
    ["hook-form"],
    ["material-ui"],
    ["pwa", "mint"],
  ],
];
