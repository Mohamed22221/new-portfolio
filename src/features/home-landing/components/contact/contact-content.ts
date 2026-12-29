import { siteConfig } from "@/config/site";
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from "@/constants/icons/social";
import type { IconComponent } from "@/constants/icons/types";

export const contactIntro = {
  title: "Get in touch.",
  description: "Tell me about the role, the team or the project you have in mind.",
} as const;

export const openTo = ["Full-time positions", "Remote roles", "Freelance projects"] as const;

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: IconComponent;
  iconClassName: string;
}

export const contactLinks: readonly ContactLink[] = [
  {
    label: "Email",
    value: siteConfig.links.email.replace("mailto:", ""),
    href: siteConfig.links.email,
    icon: MailIcon,
    iconClassName: "bg-[#ffe79c]",
  },
  {
    label: "Phone",
    value: "+20 109 429 6267",
    href: siteConfig.links.phone,
    icon: PhoneIcon,
    iconClassName: "bg-[#c4f4df]",
  },
  {
    label: "LinkedIn",
    value: siteConfig.name,
    href: siteConfig.links.linkedin,
    icon: LinkedinIcon,
    iconClassName: "bg-[#d0e8ff]",
  },
  {
    label: "GitHub",
    value: "@Mohamed22221",
    href: siteConfig.links.github,
    icon: GithubIcon,
    iconClassName: "bg-[#f6d7e8]",
  },
];
