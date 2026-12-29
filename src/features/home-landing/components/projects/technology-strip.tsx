import { MarqueeViewport } from "@/components/ui/marquee-viewport";
import { TechnologyMark } from "@/constants/icons/skills";
import { technologies, type Technology } from "@/constants/technologies";
import { cn } from "@/lib/utils/cn";

interface TechnologyStripProps {
  items: readonly Technology[];
  className?: string;
}

/**
 * The project's technologies, moving past in a loop. Like the hero's skills band, it stops under a
 * mouse and moves by drag, swipe, trackpad or arrow keys. It rests on slides that are out of view.
 * With reduced motion it stays still and scrolls by hand.
 */
export function TechnologyStrip({ items, className }: TechnologyStripProps) {
  const marks = items.map((technology) => (
    <li key={technology} className="flex items-center gap-2 lg:gap-2.5">
      <TechnologyMark technology={technology} className="size-5 lg:size-6.25" />
      <span className="mr-3 whitespace-nowrap lg:mr-4.5">{technologies[technology]}</span>
      <span aria-hidden="true" className="h-3.5 w-px bg-[#322c1f]/16" />
    </li>
  ));
  const groupClassName =
    "flex min-w-[100cqw] shrink-0 items-center justify-around gap-x-3 pl-3 lg:gap-x-4.75 lg:pl-4.75";

  return (
    <MarqueeViewport
      label="Built with. Arrow keys move it, Space stops or restarts it."
      className={cn(
        "@container relative h-11.5 items-center rounded-[14px] border border-[#383024]/9 bg-[#f9f8f5] text-[13px] font-semibold tracking-[-0.01em] text-[#333230] before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-1 before:w-5 before:bg-linear-to-r before:from-[#f9f8f5] after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:w-8 after:bg-linear-to-l after:from-[#f9f8f5] focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:overflow-x-auto motion-reduce:before:hidden motion-reduce:after:hidden lg:h-13.5 lg:text-base",
        className,
      )}
    >
      <div className="motion-safe:in-[[inert]]:paused flex w-max [--marquee-duration:32s] motion-safe:animate-marquee">
        <ul className={groupClassName}>{marks}</ul>
        <ul aria-hidden="true" className={cn(groupClassName, "motion-reduce:hidden")}>
          {marks}
        </ul>
      </div>
    </MarqueeViewport>
  );
}
