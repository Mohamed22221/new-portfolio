import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/cn";

const barVariants = cva(
  // The sides sit just off screen on small screens, so only the inner edge and its corners show.
  "pointer-events-auto -mx-0.5 flex items-center border-[1.5px] border-ink bg-ivory [--bar-shadow:var(--color-ink)] dark:border-bar-dark-line dark:bg-bar-dark dark:[--bar-shadow:var(--color-midnight)]",
  {
    variants: {
      edge: {
        top: "rounded-b-[20px] border-t-0 shadow-[0_3px_0_0_var(--bar-shadow)] lg:mx-0 lg:rounded-pill lg:border-t-[1.5px] lg:shadow-[3px_3px_0_0_var(--bar-shadow)]",
        bottom: "rounded-t-[20px] border-b-0 shadow-[0_-3px_0_0_var(--bar-shadow)]",
      },
    },
  },
);

type FloatingBarProps = ComponentProps<"div"> & Required<VariantProps<typeof barVariants>>;

/**
 * The surface of the top bar and the mobile dock. Below lg it is attached to its edge of the screen
 * and rounded on the other side. From lg up the top bar floats as a pill. It is solid, so it looks
 * the same over light and dark sections. In dark it takes a deep butter tone to stand out.
 */
export function FloatingBar({ edge, className, ...props }: FloatingBarProps) {
  return <div className={cn(barVariants({ edge }), className)} {...props} />;
}
