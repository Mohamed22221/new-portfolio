import type { ComponentProps } from "react";

import { Surface, type SurfaceVariant } from "@/components/layout/surface";
import { cn } from "@/lib/utils/cn";

interface SectionProps extends ComponentProps<"section"> {
  /** The section's own background. Leave it out for a transparent section. */
  surface?: SurfaceVariant;
}

/**
 * Full-width page section, as tall as its content, with the same space above and below in every
 * section. Links to it stop where the fixed top bar doesn't cover its title. Put a Container inside
 * it when the content needs the page width.
 */
export function Section({ surface, className, children, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        "relative isolate w-full scroll-mt-10 py-section lg:scroll-mt-8 lg:py-section-wide",
        surface === "midnight" && "text-midnight-title",
        className,
      )}
      {...props}
    >
      {surface && <Surface variant={surface} />}
      {children}
    </section>
  );
}
