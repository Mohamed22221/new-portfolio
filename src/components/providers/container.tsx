import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/cn";

// The gutters sit outside the design width, so the content itself reaches the full 1440px or 1308px.
// They stay the same on screen in a section scaled by zoom-content, so every edge lines up.
const containerVariants = cva(
  "mx-auto w-full px-(--gutter) [--gutter:calc(max(var(--spacing-gutter),env(safe-area-inset-left),env(safe-area-inset-right))/var(--zoom,1))] md:[--gutter:calc(max(var(--spacing-gutter-wide),env(safe-area-inset-left),env(safe-area-inset-right))/var(--zoom,1))]",
  {
    variants: {
      size: {
        content: "max-w-[calc(var(--container-content)+2*var(--gutter))]",
        narrow: "max-w-[calc(var(--container-narrow)+2*var(--gutter))]",
      },
    },
    defaultVariants: {
      size: "content",
    },
  },
);

type ContainerProps = ComponentProps<"div"> & VariantProps<typeof containerVariants>;

/**
 * Centers content at the design width. Opt in per section: anything outside a
 * Container stays full width.
 */
export function Container({ size, className, ...props }: ContainerProps) {
  return <div className={cn(containerVariants({ size }), className)} {...props} />;
}
