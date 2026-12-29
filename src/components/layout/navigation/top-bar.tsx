import { Suspense } from "react";

import { FloatingBar } from "@/components/layout/navigation/floating-bar";
import { NavActiveMarker } from "@/components/layout/navigation/nav-active-marker";
import { SocialLinks } from "@/components/layout/navigation/social-links";
import { ThemeToggle } from "@/components/layout/navigation/theme-toggle";
import { Container } from "@/components/providers/container";
import { SectionLink } from "@/components/ui/section-link";
import type { NavItem } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { MonogramIcon } from "@/constants/icons/global";

export function TopBar({ items }: { items: readonly NavItem[] }) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-2.5 z-50 lg:top-4">
      <Container size="narrow">
        <FloatingBar className="h-15 justify-between pr-2.5 pl-3 text-foreground min-[26rem]:pl-3.5 lg:grid lg:h-19.5 lg:grid-cols-[1fr_auto_1fr] lg:pr-6 lg:pl-6">
          <SectionLink
            href="/#home"
            className="flex items-center gap-1 justify-self-start rounded-md outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:gap-2.25"
          >
            <MonogramIcon className="size-9.25 lg:size-11.75" />
            <span className="font-heading text-[13px] font-bold tracking-[-0.01em] whitespace-nowrap max-[23.4rem]:sr-only min-[26rem]:text-[15px] lg:text-[21px] lg:tracking-[-0.02em]">
              {siteConfig.name}
            </span>
          </SectionLink>

          <nav aria-label="Main" className="ml-1 max-lg:hidden">
            <ul className="flex items-center gap-1.5">
              {items.map(({ label, href, sections }, index) => (
                <li key={href}>
                  <SectionLink
                    href={href}
                    className="group flex h-12 w-20 items-center justify-center rounded-md pt-0.5 text-[17px] font-semibold tracking-[-0.01em] outline-none focus-visible:outline-2 focus-visible:outline-ring xl:w-23"
                  >
                    <span className="relative">
                      {label}
                      <span
                        aria-hidden="true"
                        className="absolute top-[calc(100%-1px)] left-1/2 h-1.25 w-[79%] -translate-x-1/2 scale-x-0 rounded-[3px] bg-butter opacity-0 shadow-marker transition-[scale,opacity] duration-200 group-has-data-active:scale-x-100 group-has-data-active:opacity-100 motion-reduce:transition-none"
                      />
                    </span>
                    <Suspense fallback={null}>
                      <NavActiveMarker href={href} sections={sections} isDefault={index === 0} />
                    </Suspense>
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-self-end">
            <SocialLinks />
            <span
              aria-hidden="true"
              className="mr-1 ml-1.5 h-5 w-px bg-ink/22 min-[26rem]:mr-1.25 min-[26rem]:ml-2.25 lg:mr-2.75 lg:ml-4 lg:h-6.5 dark:bg-fog"
            />
            <ThemeToggle />
          </div>
        </FloatingBar>
      </Container>
    </header>
  );
}
