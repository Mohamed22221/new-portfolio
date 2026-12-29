import { type MouseEvent, type PointerEvent, useRef } from "react";
import { flushSync } from "react-dom";

import type { Experience } from "@/features/home-landing/components/about/about-content";
import {
  type DeckPosition,
  ExperienceCard,
} from "@/features/home-landing/components/about/experience-card";

export interface ExperienceDeckProps {
  /** Prefix of the tab and panel ids. */
  id: string;
  experiences: readonly Experience[];
  selected: number;
  /** The card that was in front before the last switch, and the way it left. */
  leaving: { index: number; direction: "next" | "previous" } | null;
  stickerLabel: string;
  onStep: (step: 1 | -1) => void;
}

/** Pointer travel in pixels before a press counts as a drag. */
const DRAG_START = 6;
/** Share of the card's width, or speed in pixels per millisecond, that turns the card. */
const TURN_DISTANCE = 0.22;
const TURN_SPEED = 0.45;

const dragVariables = ["--drag", "--pull-next", "--pull-previous"];

function getPosition(index: number, selected: number, total: number): DeckPosition {
  const offset = (index - selected + total) % total;
  if (offset === 0) return "front";
  if (offset === 1) return "next";
  return offset === total - 1 ? "previous" : "hidden";
}

/**
 * A stack of cards, one per employer. The edges on the right and left belong to the next and
 * previous cards. Swiping, dragging or picking an edge turns the front card to the back.
 * Every card sits in the same grid cell, so the tallest one sets the height of the deck.
 */
export function ExperienceDeck({
  id,
  experiences,
  selected,
  leaving,
  stickerLabel,
  onStep,
}: ExperienceDeckProps) {
  const deckRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; time: number; distance: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    suppressClick.current = false;
    if (!event.isPrimary || event.button !== 0) return;
    drag.current = { x: event.clientX, time: event.timeStamp, distance: 0, moved: false };
  }

  // Dragging writes CSS variables on the deck, so the cards follow the pointer without a render.
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const deck = event.currentTarget;
    const distance = event.clientX - drag.current.x;

    if (!drag.current.moved) {
      if (Math.abs(distance) < DRAG_START) return;
      drag.current.moved = true;
      deck.setPointerCapture(event.pointerId);
      deck.dataset.dragging = "";
    }

    const pull = Math.min(Math.abs(distance) / (deck.clientWidth * 0.5), 1);
    drag.current.distance = distance;
    deck.dataset.pull = distance < 0 ? "next" : "previous";
    deck.style.setProperty("--drag", String(distance));
    deck.style.setProperty("--pull-next", String(distance < 0 ? pull : 0));
    deck.style.setProperty("--pull-previous", String(distance > 0 ? pull : 0));
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const ended = drag.current;
    drag.current = null;
    if (!ended?.moved) return;

    const deck = event.currentTarget;
    delete deck.dataset.dragging;
    delete deck.dataset.pull;
    dragVariables.forEach((name) => deck.style.removeProperty(name));
    suppressClick.current = true;

    const speed = Math.abs(ended.distance) / (event.timeStamp - ended.time);
    const turns =
      event.type === "pointerup" &&
      (Math.abs(ended.distance) > deck.clientWidth * TURN_DISTANCE || speed > TURN_SPEED);

    // The leaving card starts its way to the back from where the pointer let go.
    deck.style.setProperty("--tuck-from", String(turns ? ended.distance : 0));
    if (turns) onStep(ended.distance < 0 ? 1 : -1);
  }

  function handleClickCapture(event: MouseEvent) {
    // The click that ends a drag must not also press what is under the pointer.
    if (suppressClick.current) {
      suppressClick.current = false;
      event.stopPropagation();
    }
  }

  /** Turns a card with an arrow or an edge. Keyboard focus moves to the same arrow in front. */
  function handleStep(direction: 1 | -1) {
    const deck = deckRef.current;
    const label = deck?.contains(document.activeElement)
      ? document.activeElement?.getAttribute("aria-label")
      : null;

    deck?.style.removeProperty("--tuck-from");
    flushSync(() => onStep(direction));
    if (label) {
      deck
        ?.querySelector<HTMLElement>(`[role=tabpanel]:not([inert]) [aria-label="${label}"]`)
        ?.focus({ preventScroll: true });
    }
  }

  return (
    <div className="relative mx-auto w-[92%] max-w-76.5 sm:max-w-100 tablet:max-w-111 lg:w-full tablet-portrait:max-w-130">
      <div
        ref={deckRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={handleClickCapture}
        className="group/deck isolate grid cursor-grab touch-pan-y grid-cols-1 select-none data-dragging:cursor-grabbing"
      >
        {experiences.map((experience, index) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            index={index}
            total={experiences.length}
            position={getPosition(index, selected, experiences.length)}
            leaving={leaving?.index === index ? leaving.direction : null}
            panelId={`${id}-panel-${experience.id}`}
            tabId={`${id}-tab-${experience.id}`}
            onStep={handleStep}
          />
        ))}
      </div>

      <p aria-live="polite" className="sr-only">
        {leaving && experiences[selected].company}
      </p>

      <div aria-hidden="true" className="pointer-events-none max-lg:hidden">
        <span className="absolute -top-4 -left-0.75 h-7.5 w-29.5 origin-top-left -rotate-10 bg-butter/86" />
        <span className="absolute -top-14 -right-4 flex h-10 w-36 origin-top-left rotate-6 items-center justify-center rounded-full border-[1.4px] border-ink bg-mint text-[17px] font-medium tracking-[-0.01em] text-ink">
          {stickerLabel}
        </span>
      </div>
    </div>
  );
}
