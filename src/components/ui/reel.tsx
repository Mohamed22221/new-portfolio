import type { IconComponent } from "@/constants/icons/types";
import { cn } from "@/lib/utils/cn";

export interface ReelItem {
  label: string;
  icon?: IconComponent;
}

interface ReelProps {
  /** What screen readers get in place of the moving labels. Leave it out inside hidden artwork. */
  accessibleLabel?: string;
  items: readonly ReelItem[];
  /** The `motion-safe:animate-*` utility whose keyframes match the number of items. */
  className: string;
}

/**
 * Rolls through its labels in place, one line high. Reduced motion shows the first label only.
 * The widest label sets the width, so nothing around it moves. Only the vertical axis clips, because
 * tight letter spacing pushes the last letter past the box.
 */
export function Reel({ accessibleLabel, items, className }: ReelProps) {
  return (
    <>
      {accessibleLabel && <span className="sr-only">{accessibleLabel}</span>}
      <span aria-hidden="true" className="inline-flex h-[1lh] overflow-y-clip">
        <span className={cn("flex h-max flex-col", className)}>
          {[...items, items[0]].map(({ label, icon: Icon }, index) => (
            <span key={index} className="flex h-[1lh] items-center justify-center gap-[0.4em]">
              {Icon && <Icon className="size-[1.1em]" />}
              {label}
            </span>
          ))}
        </span>
      </span>
    </>
  );
}
