import { siteConfig } from "@/config/site";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/constants/icons/social";

const socialLinks = [
  { label: "GitHub", href: siteConfig.links.github, icon: GithubIcon, isExternal: true },
  { label: "LinkedIn", href: siteConfig.links.linkedin, icon: LinkedinIcon, isExternal: true },
  { label: "Email", href: siteConfig.links.email, icon: MailIcon, isExternal: false },
];

export function SocialLinks() {
  return (
    <ul className="flex items-center min-[26rem]:gap-1.5 lg:gap-2.5">
      {socialLinks.map(({ label, href, icon: Icon, isExternal }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            {...(isExternal && { target: "_blank", rel: "noreferrer" })}
            className="group flex size-8 items-center justify-center rounded-[10px] outline-none focus-visible:outline-2 focus-visible:outline-ring min-[26rem]:size-8.5 lg:size-10"
          >
            <Icon className="size-4.75 transition-transform duration-200 group-hover:scale-112 motion-reduce:transition-none lg:size-6" />
          </a>
        </li>
      ))}
    </ul>
  );
}
