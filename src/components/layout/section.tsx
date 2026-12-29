import type { ComponentProps } from "react";

import { Surface, type SurfaceVariant } from "@/components/layout/surface";
import { cn } from "@/lib/utils/cn";

interface SectionProps extends ComponentProps<"section"> {
  /** The section's own background. Leave it out for a transparent section. */
  surface?: SurfaceVariant;
}

/** Full-width page section. Put a Container inside it when the content needs the page width. */
export function Section({ surface, className, children, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        "relative isolate w-full",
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
