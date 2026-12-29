import {
  AboutIcon,
  ContactIcon,
  HomeIcon,
  ProjectsIcon,
  SkillsIcon,
} from "@/constants/icons/global";
import type { IconComponent } from "@/constants/icons/types";

export interface NavItem {
  /** Visible in the top bar, and the accessible name in the mobile dock. */
  label: string;
  /** A route such as `/projects`, or a section such as `/#about`. */
  href: string;
  /** Shown in the mobile dock. */
  icon: IconComponent;
  /**
   * Ids of the page sections that mark this item as current while scrolling. Leave it out for a
   * route, which is current when the URL matches.
   */
  sections?: readonly string[];
}

export const homeNavItems: readonly NavItem[] = [
  { label: "Home", href: "/#home", icon: HomeIcon, sections: ["home"] },
  // Impact has no item of its own, so it counts as About.
  { label: "About", href: "/#about", icon: AboutIcon, sections: ["about", "impact"] },
  { label: "Projects", href: "/#projects", icon: ProjectsIcon, sections: ["projects"] },
  { label: "Skills", href: "/#skills", icon: SkillsIcon, sections: ["skills"] },
  { label: "Contact", href: "/#contact", icon: ContactIcon, sections: ["contact", "footer"] },
];
