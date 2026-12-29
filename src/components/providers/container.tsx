import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/cn";

// The gutters sit outside the design width, so the content itself reaches the full 1440px or 1308px.
const containerVariants = cva("mx-auto w-full px-gutter md:px-gutter-wide", {
  variants: {
    size: {
      content: "max-w-[calc(var(--container-content)+2*var(--spacing-gutter-wide))]",
      narrow: "max-w-[calc(var(--container-narrow)+2*var(--spacing-gutter-wide))]",
    },
  },
  defaultVariants: {
    size: "content",
  },
});

type ContainerProps = ComponentProps<"div"> & VariantProps<typeof containerVariants>;

/**
 * Centers content at the design width. Opt in per section: anything outside a
 * Container stays full width.
 */
export function Container({ size, className, ...props }: ContainerProps) {
  return <div className={cn(containerVariants({ size }), className)} {...props} />;
}
