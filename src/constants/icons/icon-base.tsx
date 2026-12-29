import type { IconProps } from "@/constants/icons/types";
import { cn } from "@/lib/utils/cn";

/** The `<svg>` every icon renders: applies the shared sizing and accessibility contract. */
export function IconBase({ size, label, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      fill="none"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      className={cn("shrink-0", className)}
      {...props}
    />
  );
}
