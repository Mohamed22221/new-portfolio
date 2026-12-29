import { Suspense } from "react";

import { FloatingBar } from "@/components/layout/navigation/floating-bar";
import { NavActiveMarker } from "@/components/layout/navigation/nav-active-marker";
import { Container } from "@/components/providers/container";
import { SectionLink } from "@/components/ui/section-link";
import type { NavItem } from "@/config/navigation";

export function MobileDock({ items }: { items: readonly NavItem[] }) {
  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Mobile sections"
      className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 lg:hidden"
    >
      <Container>
        <FloatingBar className="mx-auto h-15 max-w-83 px-1.75 text-foreground">
          <ul className="flex w-full items-center gap-1">
            {items.map(({ label, href, icon: Icon, sections }, index) => (
              <li key={href} className="flex-1">
                <SectionLink
                  href={href}
                  aria-label={label}
                  className="group relative isolate flex h-12 items-center justify-center rounded-pill outline-none focus-visible:outline-2 focus-visible:outline-ring has-data-active:text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0.5 -z-10 rounded-pill border-[1.5px] border-ink bg-butter opacity-0 transition-opacity duration-200 group-has-data-active:opacity-100 motion-reduce:transition-none"
                  />
                  <Icon className="size-5.25" />
                  <Suspense fallback={null}>
                    <NavActiveMarker href={href} sections={sections} isDefault={index === 0} />
                  </Suspense>
                </SectionLink>
              </li>
            ))}
          </ul>
        </FloatingBar>
      </Container>
    </nav>
  );
}
