import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/cn";

/**
 * The pill behind the top bar and the mobile dock. It is solid, so it looks the same over light and
 * dark sections, and has the outline and offset shadow of the site's cards.
 */
export function FloatingBar({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "pointer-events-auto flex items-center rounded-pill border-[1.5px] border-ink bg-ivory shadow-[3px_3px_0_0_var(--color-ink)] dark:border-line dark:bg-raised dark:shadow-[3px_3px_0_0_var(--color-midnight)]",
        className,
      )}
      {...props}
    />
  );
}
