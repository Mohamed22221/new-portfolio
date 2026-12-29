import { Suspense } from "react";

import { FloatingBar } from "@/components/layout/navigation/floating-bar";
import { NavActiveMarker } from "@/components/layout/navigation/nav-active-marker";
import { SectionLink } from "@/components/ui/section-link";
import type { NavItem } from "@/config/navigation";

/** The links on small screens. A butter tab hangs from the bar's top edge over the current one. */
export function MobileDock({ items }: { items: readonly NavItem[] }) {
  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Mobile sections"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 lg:hidden"
    >
      <FloatingBar
        edge="bottom"
        className="px-3 pb-[env(safe-area-inset-bottom)] text-body-ink dark:text-fog"
      >
        <ul className="mx-auto flex w-full max-w-110">
          {items.map(({ label, href, icon: Icon, sections }, index) => (
            <li key={href} className="min-w-0 flex-1">
              <SectionLink
                href={href}
                className="group relative flex h-15 flex-col items-center justify-center gap-1.25 rounded-xl pt-1.5 text-[11px] leading-none font-medium tracking-[-0.01em] outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring has-data-active:font-bold has-data-active:text-ink dark:has-data-active:text-butter"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 h-1.5 w-11 -translate-x-1/2 scale-x-0 rounded-b-[5px] border-[1.5px] border-t-0 border-ink bg-butter-shadow transition-[scale] duration-250 ease-out group-has-data-active:scale-x-100 motion-reduce:transition-none dark:border-0 dark:bg-butter"
                />
                <Icon className="size-5.25" />
                {label}
                <Suspense fallback={null}>
                  <NavActiveMarker href={href} sections={sections} isDefault={index === 0} />
                </Suspense>
              </SectionLink>
            </li>
          ))}
        </ul>
      </FloatingBar>
    </nav>
  );
}
