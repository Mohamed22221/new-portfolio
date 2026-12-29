import Image from "next/image";

import { ArrowRightIcon } from "@/constants/icons/global";
import type { Experience } from "@/features/home-landing/components/about/about-content";
import { cn } from "@/lib/utils/cn";

/** Where a card lies in the deck. Two cards show their edges behind the front one. */
export type DeckPosition = "front" | "next" | "previous" | "hidden";

interface ExperienceCardProps {
  experience: Experience;
  index: number;
  total: number;
  position: DeckPosition;
  /** The way this card is leaving the front, if it is the one that was there. */
  leaving: "next" | "previous" | null;
  panelId: string;
  tabId: string;
  onStep: (step: 1 | -1) => void;
}

// --drag is the distance in pixels the front card was dragged. --pull-next and --pull-previous go
// from 0 to 1 while a drag brings that card forward: it straightens and shows its content.
const positionClassNames: Record<DeckPosition, string> = {
  front:
    "z-30 translate-x-[calc(var(--drag,0)*1px)] rotate-[calc(var(--drag,0)*0.03deg)] border-border bg-popover",
  next: "z-20 translate-x-1 -translate-y-0.75 rotate-[calc(6deg*(1-var(--pull-next,0)))] border-ink bg-[color-mix(in_srgb,var(--popover)_calc(var(--pull-next,0)*100%),var(--color-sky))] tablet:translate-x-4 tablet:-translate-y-1.25 [@media(hover:hover)]:hover:translate-x-6",
  previous:
    "z-10 -translate-x-1 -translate-y-0.5 rotate-[calc(-8deg*(1-var(--pull-previous,0)))] border-ink bg-[color-mix(in_srgb,var(--popover)_calc(var(--pull-previous,0)*100%),var(--color-butter))] group-data-[pull=previous]/deck:z-25 tablet:-translate-x-3.75 tablet:-translate-y-2 [@media(hover:hover)]:hover:-translate-x-6",
  hidden: "pointer-events-none z-0 scale-95 border-ink bg-popover opacity-0",
};

const contentClassNames: Record<DeckPosition, string> = {
  front: "",
  next: "opacity-(--pull-next,0)",
  previous: "opacity-(--pull-previous,0)",
  hidden: "opacity-0",
};

const arrowClassName =
  "grid size-11 cursor-pointer place-items-center rounded-full border-[1.4px] border-ink text-ink transition-transform duration-200 outline-none hover:scale-108 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-95 motion-reduce:transition-none lg:size-12";

function twoDigits(value: number) {
  return String(value).padStart(2, "0");
}

export function ExperienceCard({
  experience,
  index,
  total,
  position,
  leaving,
  panelId,
  tabId,
  onStep,
}: ExperienceCardProps) {
  const isFront = position === "front";

  return (
    <div
      className={cn(
        "relative rounded-2xl border-[1.4px] text-popover-foreground transition-[translate,rotate,scale,opacity,background-color,border-color] duration-500 ease-[cubic-bezier(0.3,0.9,0.35,1)] [grid-area:1/1] group-data-dragging/deck:transition-none motion-reduce:transition-none tablet:rounded-3xl",
        positionClassNames[position],
        leaving && "motion-safe:animate-tuck",
        leaving === "previous" && "[--tuck-to:1]",
      )}
    >
      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={tabId}
        inert={!isFront}
        className={cn(
          "flex h-full flex-col px-2.25 pt-2.25 pb-1 transition-opacity duration-200 group-data-dragging/deck:transition-none motion-reduce:transition-none tablet:px-3 tablet:pt-3",
          contentClassNames[position],
          leaving && "delay-200",
        )}
      >
        <article>
          <Image
            src={experience.image}
            alt=""
            width={416}
            height={136}
            sizes="(max-width: 639px) 286px, 494px"
            draggable={false}
            className="h-19.25 w-full rounded-[13px] object-cover sm:h-auto lg:h-[clamp(7rem,14.9dvh,8.5rem)] tablet-portrait:h-auto"
          />
          <div className="px-1.5 pt-3 pb-3 tablet:px-3 tablet:pt-5 tablet:pb-6">
            <p className="flex gap-[1em] text-[clamp(0.5625rem,2.75vw,0.6875rem)] leading-[1.3] font-semibold tracking-[0.08em] whitespace-nowrap text-copy uppercase tablet:gap-4 tablet:text-[13px]">
              {experience.period}
              <span aria-hidden="true">/</span>
              {experience.location}
            </p>
            <h3 className="mt-1 font-heading text-xl leading-[1.3] font-bold tracking-[-0.04em] tablet:mt-2 tablet:text-3xl tablet:leading-[1.2]">
              {experience.company}
            </h3>
            <p className="mt-0.5 text-[13px] font-semibold text-copy tablet:mt-1.5 tablet:text-[17px]">
              {experience.role}
            </p>
            <p className="mt-2 text-[13px] leading-[1.35] text-copy tablet:mt-3 tablet:text-[17px]">
              {experience.description}
            </p>
          </div>
        </article>

        <div className="mx-1.5 mt-auto flex items-center gap-3 border-t border-brand-navy/14 pt-1 tablet:mx-3 tablet:gap-4 tablet:py-3 dark:border-transparent">
          <p className="text-xs font-semibold tracking-[0.08em] whitespace-pre text-copy tablet:text-sm">
            <span className="sr-only">{`Experience ${index + 1} of ${total}`}</span>
            <span aria-hidden="true">{`${twoDigits(index + 1)}  /  ${twoDigits(total)}`}</span>
          </p>
          <span aria-hidden="true" className="flex gap-1 max-[22.5rem]:hidden tablet:gap-1.25">
            {Array.from({ length: total }, (_, bar) => (
              <span
                key={bar}
                className={cn(
                  "h-0.75 w-2.75 rounded-full tablet:w-4.25",
                  bar === index ? "bg-brand-blue" : "bg-brand-blue/25 dark:bg-fog",
                )}
              />
            ))}
          </span>
          <div className="ml-auto flex gap-1 tablet:gap-2.5">
            <button
              type="button"
              aria-label="Previous experience"
              onClick={() => onStep(-1)}
              className={cn(arrowClassName, "bg-paper")}
            >
              <ArrowRightIcon className="size-5 rotate-180" />
            </button>
            <button
              type="button"
              aria-label="Next experience"
              onClick={() => onStep(1)}
              className={cn(arrowClassName, "bg-butter")}
            >
              <ArrowRightIcon className="size-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Lets a mouse or finger pick a card by its edge. The arrows do the same for keyboards. */}
      {(position === "next" || position === "previous") && (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => onStep(position === "next" ? 1 : -1)}
          className="absolute inset-0 cursor-pointer rounded-[inherit]"
        />
      )}
    </div>
  );
}
