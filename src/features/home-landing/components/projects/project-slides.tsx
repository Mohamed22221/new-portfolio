"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "@/constants/icons/global";
import { ProjectSlide } from "@/features/home-landing/components/projects/project-slide";
import { projects } from "@/features/home-landing/components/projects/projects-content";
import { cn } from "@/lib/utils/cn";

export function formatNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

/** The share of a slide that a drag must cover to turn it, however slow it is. */
const TURN_DISTANCE = 0.15;

const arrowClassName =
  "size-11 cursor-pointer rounded-full border-[1.4px] border-ink text-ink hover:text-ink lg:size-12 dark:hover:text-ink";

/** An endless carousel with one project per slide. It moves by arrow, swipe or mouse drag. */
export function ProjectSlides() {
  const [viewportRef, carousel] = useEmblaCarousel({
    loop: true,
    duration: 28,
    // Dragging the technologies moves them, not the slide.
    watchDrag: (_, event) => !(event.target as Element).closest("[data-marquee]"),
  });
  const [selected, setSelected] = useState(0);
  // Screen readers hear the project's name only after a change, not when the page loads.
  const [hasMoved, setHasMoved] = useState(false);

  useEffect(() => {
    if (!carousel) return;
    const update = () => {
      setSelected(carousel.selectedScrollSnap());
      setHasMoved(true);
    };
    // Embla wants a quick flick or half a slide, which is a long way on a wide screen.
    let from = 0;
    const startDrag = () => {
      from = carousel.selectedScrollSnap();
    };
    const endDrag = () => {
      if (carousel.selectedScrollSnap() !== from) return;
      const moved = carousel.scrollProgress() - carousel.scrollSnapList()[from];
      // The loop goes from 1 back to 0, so the short way around is the real one.
      const slides = (moved - Math.round(moved)) * projects.length;
      if (slides > TURN_DISTANCE) carousel.scrollNext();
      else if (slides < -TURN_DISTANCE) carousel.scrollPrev();
    };

    carousel.on("select", update).on("pointerDown", startDrag).on("pointerUp", endDrag);
    return () => {
      carousel.off("select", update).off("pointerDown", startDrag).off("pointerUp", endDrag);
    };
  }, [carousel]);

  function move(direction: "next" | "previous") {
    const jump = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (direction === "next") carousel?.scrollNext(jump);
    else carousel?.scrollPrev(jump);
  }

  return (
    <div role="group" aria-roledescription="carousel" aria-labelledby="projects-title">
      <div className="flex items-center gap-2.5 lg:gap-4.25">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Previous project"
          onClick={() => move("previous")}
          className={cn(arrowClassName, "bg-paper hover:bg-sky dark:hover:bg-sky")}
        >
          <ArrowRightIcon className="size-5 rotate-180" />
        </Button>
        <p
          aria-hidden="true"
          className="w-16 text-center text-sm font-semibold tracking-[-0.01em] whitespace-pre text-copy tabular-nums lg:w-20 lg:text-[17px]"
        >
          {`${formatNumber(selected)}   /   ${formatNumber(projects.length - 1)}`}
        </p>
        <p aria-live="polite" className="sr-only">
          {hasMoved && `${projects[selected].name}, project ${selected + 1} of ${projects.length}`}
        </p>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Next project"
          onClick={() => move("next")}
          className={cn(arrowClassName, "bg-sky hover:bg-sky-strong dark:hover:bg-sky-strong")}
        >
          <ArrowRightIcon className="size-5" />
        </Button>
      </div>

      <div
        ref={viewportRef}
        className="mt-3 cursor-grab overflow-hidden rounded-[18px] pb-px active:cursor-grabbing lg:mt-4.25 lg:rounded-[26px]"
      >
        <ul className="-ml-4 flex touch-pan-y touch-pinch-zoom">
          {projects.map((project, index) => (
            <li
              key={project.id}
              inert={index !== selected}
              className="min-w-0 shrink-0 grow-0 basis-full pl-4"
            >
              <ProjectSlide project={project} number={formatNumber(index)} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
