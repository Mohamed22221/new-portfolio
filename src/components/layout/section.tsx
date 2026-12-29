import type { ComponentProps } from "react";

import { Surface, type SurfaceVariant } from "@/components/layout/surface";
import { cn } from "@/lib/utils/cn";

interface SectionProps extends ComponentProps<"section"> {
  /** Leaves out the scaling on wide screens, for a section that sizes itself. */
  isFullSize?: boolean;
  /** The section's own background. Leave it out for a transparent section. */
  surface?: SurfaceVariant;
}

/**
 * Full-width page section, as tall as its content, with the same space above and below in every
 * section. On wide screens everything in it scales with the screen (see `zoom-content`). Links to it stop where the fixed top bar doesn't cover its title. Put a Container inside
 * it when the content needs the page width.
 */
export function Section({
  surface,
  isFullSize = false,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative isolate w-full scroll-mt-10 py-section lg:scroll-mt-12 lg:py-section-wide",
        !isFullSize && "zoom-content",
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
