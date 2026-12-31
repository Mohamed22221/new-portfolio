import { siteConfig } from "@/config/site";
import { CodeIcon, GlobeIcon, ProjectsIcon, StarIcon } from "@/constants/icons/global";
import type { IconComponent } from "@/constants/icons/types";

/** The small drawing under a metric. It counts the number out, one mark at a time. */
export type ImpactTally =
  | { shape: "bar" | "tile" | "star"; count: number }
  | { shape: "code"; countries: readonly { code: string; name: string }[] };

export interface ImpactMetric {
  value: string;
  label: string;
  description: string;
  /** Makes the whole card a link that opens in a new tab. */
  href?: string;
  icon: IconComponent;
  tally: ImpactTally;
  /** Tailwind classes for the card's offset shadow and its fill while raised. */
  cardClassName: string;
  /** The stronger fill of the icon tile and the tally marks. */
  accentClassName: string;
  /** How the icon moves while the card is raised. */
  iconClassName: string;
}

export const impactMetrics: readonly ImpactMetric[] = [
  {
    value: "5+",
    label: "Years of experience",
    description: "Full-stack engineering",
    icon: CodeIcon,
    tally: { shape: "bar", count: 5 },
    cardClassName: "shadow-butter-shadow raised:bg-butter",
    accentClassName: "bg-butter-strong fill-butter-strong",
    iconClassName:
      "**:data-[part=left]:transition-transform **:data-[part=left]:duration-300 **:data-[part=right]:transition-transform **:data-[part=right]:duration-300 motion-safe:group-raised/metric:**:data-[part=left]:-translate-x-0.5 motion-safe:group-raised/metric:**:data-[part=right]:translate-x-0.5",
  },
  {
    value: "4",
    label: "Countries",
    description: "Remote collaboration",
    icon: GlobeIcon,
    tally: {
      shape: "code",
      countries: [
        { code: "SA", name: "Saudi Arabia" },
        { code: "DE", name: "Germany" },
        { code: "TR", name: "Türkiye" },
        { code: "KW", name: "Kuwait" },
      ],
    },
    cardClassName: "shadow-sky-shadow raised:bg-sky",
    accentClassName: "bg-sky-strong fill-sky-strong",
    iconClassName:
      "**:data-[part=meridian]:origin-center motion-safe:group-raised/metric:**:data-[part=meridian]:animate-turn",
  },
  {
    value: "8",
    label: "Projects delivered",
    description: "Web applications",
    icon: ProjectsIcon,
    tally: { shape: "tile", count: 8 },
    cardClassName: "shadow-mint-shadow raised:bg-mint",
    accentClassName: "bg-mint-strong fill-mint-strong",
    iconClassName:
      "origin-bottom motion-safe:group-raised/metric:-skew-x-12 motion-safe:group-raised/metric:scale-105",
  },
  {
    value: "5/5",
    label: "Client rating",
    description: "Mostaql",
    href: siteConfig.links.mostaql,
    icon: StarIcon,
    tally: { shape: "star", count: 5 },
    cardClassName: "shadow-rose-shadow raised:bg-rose",
    accentClassName: "bg-rose-strong fill-rose-strong",
    iconClassName: "motion-safe:group-raised/metric:rotate-72",
  },
];
