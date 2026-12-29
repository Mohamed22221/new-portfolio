import type { ReactNode } from "react";

import { StarIcon } from "@/constants/icons/global";
import type { ImpactTally as Tally } from "@/features/home-landing/components/impact/impact-content";
import { cn } from "@/lib/utils/cn";

const barHeights = [
  "h-2 tablet:h-2.5",
  "h-2.75 tablet:h-3.5",
  "h-3.5 tablet:h-4.5",
  "h-4.25 tablet:h-5.5",
  "h-5 tablet:h-6.5",
];

interface ImpactTallyProps {
  tally: Tally;
  accentClassName: string;
}

/** Counts the metric out in small marks. They pop in one by one, and hop while the card is raised. */
export function ImpactTally({ tally, accentClassName }: ImpactTallyProps) {
  const marks: ReactNode[] =
    tally.shape === "code"
      ? tally.countries.map(({ code }) => (
          <span
            key={code}
            className={cn(
              "block border-[1.5px] border-ink px-0.75 font-heading text-[11.5px] leading-[1.4] font-bold transition-colors duration-300 group-raised/metric:bg-paper sm:text-xs tablet:border-2 tablet:px-1.25 tablet:text-sm",
              accentClassName,
            )}
          >
            {code}
          </span>
        ))
      : Array.from({ length: tally.count }, (_, index) =>
          tally.shape === "star" ? (
            <StarIcon
              key={index}
              className={cn(
                accentClassName,
                "size-4 bg-transparent transition-colors duration-300 group-raised/metric:fill-paper tablet:size-6",
              )}
            />
          ) : (
            <span
              key={index}
              className={cn(
                "block w-2.25 border-[1.5px] border-ink transition-colors duration-300 group-raised/metric:bg-paper tablet:w-3.5 tablet:border-2",
                tally.shape === "bar" ? barHeights[index] : "h-2.25 tablet:h-3.5",
                accentClassName,
              )}
            />
          ),
        );

  return (
    <>
      {tally.shape === "code" && (
        <span className="sr-only">{tally.countries.map(({ name }) => name).join(", ")}</span>
      )}
      <span
        aria-hidden="true"
        className="mt-2.5 flex h-5 items-end justify-center gap-0.75 text-ink tablet:mt-3.5 tablet:h-6.5 tablet:gap-1"
      >
        {marks.map((mark, index) => (
          <span
            key={index}
            className={cn("motion-safe:group-raised/metric:animate-hop", `reveal-step-${index}`)}
          >
            <span className="block [--enter-delay:calc(var(--card-delay,0s)+0.5s+var(--reveal-step)*60ms)] motion-safe:group-data-entrance/impact:animate-pop">
              {mark}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
