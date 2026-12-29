import { cn } from "@/lib/utils/cn";

export type SurfaceVariant = "linen" | "midnight";

interface SurfaceProps {
  variant: SurfaceVariant;
  className?: string;
}

/**
 * Decorative background that fills its nearest positioned ancestor, which also
 * needs `isolate`. Section sets both; use Surface directly only for a panel
 * inside a section, such as the dark footer panel.
 *
 * - linen: white weave in light, charcoal weave in dark
 * - midnight: the same dark weave in both themes
 */
export function Surface({ variant, className }: SurfaceProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 isolate -z-10 overflow-hidden",
        variant === "midnight" ? "bg-midnight-gradient" : "bg-background",
        className,
      )}
    >
      {variant === "midnight" ? (
        // The filter reproduces Figma's exposure and contrast on the shared weave.
        <div className="absolute inset-0 bg-linen-weave bg-size-[573.44px] opacity-[0.095] brightness-[0.566] contrast-[2.861]" />
      ) : (
        <>
          <div className="absolute inset-0 bg-diffused-light dark:opacity-[0.014]" />
          <div className="absolute inset-0 bg-crumpled-paper bg-cover bg-center opacity-[0.115] dark:opacity-[0.025]" />
          <div className="absolute inset-0 bg-linen-weave bg-size-[573.44px] opacity-[0.32] mix-blend-multiply dark:opacity-[0.087] dark:mix-blend-normal" />
        </>
      )}
    </div>
  );
}
