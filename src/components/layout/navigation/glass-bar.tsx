import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/cn";

/** Frosted pill shared by the top bar and the mobile dock. */
export function GlassBar({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "pointer-events-auto flex items-center rounded-pill border-[1.25px] border-glass-border bg-glass bg-origin-border shadow-glass backdrop-blur-[22px] lg:backdrop-blur-[28px]",
        className,
      )}
      {...props}
    />
  );
}
