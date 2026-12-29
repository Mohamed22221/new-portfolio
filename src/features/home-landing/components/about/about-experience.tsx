"use client";

import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";

import type { Experience } from "@/features/home-landing/components/about/about-content";
import {
  ExperienceDeck,
  type ExperienceDeckProps,
} from "@/features/home-landing/components/about/experience-deck";
import { useDragScroll } from "@/hooks/use-drag-scroll";
import { cn } from "@/lib/utils/cn";

interface AboutExperienceProps {
  experiences: readonly Experience[];
  stickerLabel: string;
  title: ReactNode;
  summary: ReactNode;
}

/** Tabs for each employer, and the panel with the deck of cards they turn. */
export function AboutExperience({
  experiences,
  stickerLabel,
  title,
  summary,
}: AboutExperienceProps) {
  const id = useId();
  const tabsRef = useRef<HTMLDivElement>(null);
  const dragScroll = useDragScroll<HTMLDivElement>();
  const [selected, setSelected] = useState(0);
  // Null until the first switch, so nothing moves when the page loads.
  const [leaving, setLeaving] = useState<ExperienceDeckProps["leaving"]>(null);

  function select(index: number) {
    const last = experiences.length - 1;
    const target = index < 0 ? last : index > last ? 0 : index;
    if (target === selected) return;
    setLeaving({ index: selected, direction: index > selected ? "next" : "previous" });
    setSelected(target);
    showTab(target);
    return target;
  }

  /** Scrolls the tab to the middle of the row. Only the row moves, never the page. */
  function showTab(index: number) {
    const tabs = tabsRef.current;
    const tab = tabs?.querySelectorAll<HTMLElement>("[role=tab]")[index];
    if (!tabs || !tab) return;
    tabs.scrollTo({ left: tab.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2 });
  }

  function handleKeyDown(event: KeyboardEvent) {
    const index = {
      ArrowRight: selected + 1,
      ArrowLeft: selected - 1,
      Home: 0,
      End: experiences.length - 1,
    }[event.key];
    if (index === undefined) return;

    event.preventDefault();
    const target = select(index);
    if (target !== undefined) {
      tabsRef.current
        ?.querySelectorAll<HTMLButtonElement>("button")
        [target]?.focus({ preventScroll: true });
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-3.5 tablet:gap-5 xl:grid-cols-[auto_minmax(0,1fr)] xl:items-center xl:gap-8">
        {title}
        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Experience by company"
          onKeyDown={handleKeyDown}
          {...dragScroll}
          // All five tabs share the row while their text fits. Below that they keep their width and the
          // row scrolls. The small padding keeps shadows and focus rings from being cut off.
          className="relative -mx-0.5 -my-1 grid snap-x snap-proximity [scrollbar-width:none] auto-cols-[minmax(4.5rem,1fr)] grid-flow-col gap-1.25 overflow-x-auto scroll-smooth px-0.5 py-1 data-dragging:snap-none data-dragging:scroll-auto motion-reduce:scroll-auto tablet:-mx-1 tablet:auto-cols-[minmax(8rem,1fr)] tablet:gap-3 tablet:px-1 lg:auto-cols-[minmax(9.75rem,1fr)] min-[88rem]:gap-5.5"
        >
          {experiences.map(({ id: key, company, shortCompany, years, shortYears }, index) => (
            <button
              key={key}
              type="button"
              role="tab"
              id={`${id}-tab-${key}`}
              aria-controls={`${id}-panel-${key}`}
              aria-selected={index === selected}
              aria-label={`${company}, ${years}`}
              tabIndex={index === selected ? 0 : -1}
              onClick={() => select(index)}
              className={cn(
                "flex h-13.5 cursor-pointer snap-center flex-col items-center justify-center gap-1 rounded-[11px] border-[1.1px] border-ink text-ink transition-[background-color,box-shadow,translate] duration-200 outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring motion-reduce:transition-none tablet:h-17.5 tablet:rounded-2xl tablet:border-[1.7px] lg:h-[clamp(3.5rem,7.7dvh,4.375rem)]",
                index === selected
                  ? "bg-butter-strong shadow-[2px_2px_0_0_var(--color-ink)] tablet:shadow-offset-sm"
                  : "bg-paper hover:bg-butter tablet:shadow-[1px_1px_0_0_var(--color-ink)]",
              )}
            >
              <span className="text-[10px] leading-tight whitespace-nowrap text-body-ink tablet:text-sm">
                <span className="tablet:hidden">{shortYears}</span>
                <span className="max-tablet:hidden">{years}</span>
              </span>
              <span className="text-[11px] leading-tight font-semibold tracking-[-0.01em] whitespace-nowrap tablet:text-[13px] lg:text-base xl:text-[15px] min-[88rem]:text-[17px]">
                <span className="tablet:hidden">{shortCompany}</span>
                <span className="max-tablet:hidden">{company}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4.5 grid grid-cols-1 gap-y-11 rounded-[22px] border-[1.4px] border-border bg-card px-3.5 pt-4 pb-7 text-card-foreground min-[26rem]:px-5.25 tablet:mt-6 tablet:gap-y-16 tablet:rounded-[34px] tablet:px-12 tablet:pt-10 tablet:pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,27.75rem)] lg:items-center lg:gap-x-14 lg:pt-[clamp(3.75rem,7.9dvh,4.5rem)] lg:pb-[clamp(2rem,6dvh,3.5rem)] xl:px-18.5 min-[88rem]:mt-[clamp(1.25rem,4dvh,2.3125rem)] min-[88rem]:pr-34.5 tablet-portrait:grid-cols-1">
        {summary}
        <ExperienceDeck
          id={id}
          experiences={experiences}
          selected={selected}
          leaving={leaving}
          stickerLabel={stickerLabel}
          onStep={(step) => select(selected + step)}
        />
      </div>
    </>
  );
}
