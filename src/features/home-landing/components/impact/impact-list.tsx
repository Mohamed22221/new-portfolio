"use client";

import { type PointerEvent, type ReactNode, useEffect, useRef } from "react";

/** How long a tapped card stays raised. */
const RAISED_MS = 1400;

/**
 * The metrics list. `data-entrance` plays the cards' entrance once, the first time the list scrolls
 * into view: `waiting` holds the first frame and `playing` runs it. Without the attribute the cards
 * show their final state, which is also what a visitor gets without JavaScript.
 */
export function ImpactList({ children }: { children: ReactNode }) {
  const list = useRef<HTMLDListElement>(null);
  const lowerTimer = useRef<number>(undefined);

  useEffect(() => {
    const element = list.current;
    if (!element || element.dataset.entrance) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          element.dataset.entrance = "waiting";
          return;
        }
        // A list that is already on screen when the page loads stays as it is.
        if (element.dataset.entrance) element.dataset.entrance = "playing";
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      window.clearTimeout(lowerTimer.current);
    };
  }, []);

  /** Touch screens have no hover, so a tap raises the card for a moment. A scroll never gets here. */
  function raiseTapped(event: PointerEvent<HTMLDListElement>) {
    if (event.pointerType === "mouse") return;
    const cards = Array.from(event.currentTarget.children) as HTMLElement[];
    const lower = () => cards.forEach((card) => delete card.dataset.raised);

    window.clearTimeout(lowerTimer.current);
    lower();
    const tapped = cards.find((card) => card.contains(event.target as Node));
    if (!tapped) return;
    tapped.dataset.raised = "";
    lowerTimer.current = window.setTimeout(lower, RAISED_MS);
  }

  return (
    <dl
      ref={list}
      onPointerUp={raiseTapped}
      className="group/impact mt-5 grid grid-cols-2 gap-5 pr-1 pb-1 data-[entrance=waiting]:[--enter-play:paused] lg:mt-8.75 lg:grid-cols-4 lg:pr-2 lg:pb-2 min-[88rem]:gap-9.25"
    >
      {children}
    </dl>
  );
}
