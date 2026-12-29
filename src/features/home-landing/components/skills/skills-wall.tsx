"use client";

import { MarqueeViewport } from "@/components/ui/marquee-viewport";
import { TechnologyMark } from "@/constants/icons/skills";
import { technologies } from "@/constants/technologies";
import {
  skillColumns,
  type TileTone,
} from "@/features/home-landing/components/skills/skills-content";
import { cn } from "@/lib/utils/cn";

const toneClassNames: Record<TileTone, string> = {
  white: "bg-paper",
  sky: "bg-[#dcefff]",
  mint: "bg-[#cdf7df]",
  butter: "bg-[#ffeca8]",
  rose: "bg-[#fbddea]",
};

/**
 * Six columns of skills that never stop: the first goes up, the next one down, and so on. Hovering brings
 * them to rest and shows the name of the skill under the mouse. Tiles are a share of the wall's
 * width, so it keeps its look at any size. The wall must stay shorter than one group of tiles
 * (117cqw), or the end of a column would show. With reduced motion every skill stands still in view.
 *
 * A client component so the page doesn't carry its many tiles a second time for hydration.
 */
export function SkillsWall({ className }: { className?: string }) {
  return (
    <MarqueeViewport
      label="My skills. Arrow keys move them, Space stops or restarts them."
      axis="y"
      className={cn(
        "@container aspect-[100/65] rounded-2xl mask-y-from-84% mask-y-to-99% focus-visible:outline-offset-4 focus-visible:outline-butter motion-reduce:aspect-auto motion-reduce:h-auto motion-reduce:min-h-0 motion-reduce:mask-none",
        className,
      )}
    >
      <div className="flex w-full justify-between">
        {skillColumns.map((column, index) => {
          const tiles = column.map(([technology, tone = "white"]) => (
            <li
              key={technology}
              className={cn(
                "group/tile relative grid size-[13.1cqw] shrink-0 place-items-center rounded-[3.1cqw] border border-[#344b6c]/8 text-[#24344d] shadow-[0_10px_20px_rgb(23_41_71/9%)]",
                toneClassNames[tone],
              )}
            >
              <TechnologyMark
                technology={technology}
                className="size-[6.1cqw] transition-transform duration-250 ease-out motion-reduce:transition-none lg:group-hover/tile:-translate-y-[1.7cqw] lg:group-hover/tile:scale-85"
              />
              <span className="absolute inset-x-1 bottom-[1.3cqw] flex h-[2lh] items-center justify-center text-center text-[max(0.625rem,1.7cqw)] leading-[1.1] font-semibold tracking-[-0.02em] opacity-0 transition-opacity duration-250 max-lg:sr-only lg:group-hover/tile:opacity-100">
                {technologies[technology]}
              </span>
            </li>
          ));
          // Each group ends with the same gap that separates its tiles, so half the track is one loop.
          const groupClassName = "flex flex-col gap-[3.57cqw] pb-[3.57cqw]";
          const isEven = index % 2 === 0;

          return (
            <div
              key={column[0][0]}
              className={cn(
                "h-max [--marquee-duration:12s] motion-safe:animate-marquee-y",
                // Half a tile lower than its neighbors
                isEven ? "-mt-[8.3cqw] motion-reduce:mt-0" : "[--marquee-direction:reverse]",
              )}
            >
              <ul className={groupClassName}>{tiles}</ul>
              <ul aria-hidden="true" className={cn(groupClassName, "motion-reduce:hidden")}>
                {tiles}
              </ul>
            </div>
          );
        })}
      </div>
    </MarqueeViewport>
  );
}
