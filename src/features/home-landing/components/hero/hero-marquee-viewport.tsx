"use client";

import {
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type WheelEvent,
  useRef,
} from "react";

/** Movement in pixels below which a press counts as a click. */
const CLICK_TOLERANCE = 5;
const KEYBOARD_STEP = 120;
/** Time in milliseconds to slow to a stop or get back up to speed. */
const EASE_DURATION = 450;

function getTrackAnimation(viewport: HTMLElement) {
  return viewport.firstElementChild?.getAnimations()[0];
}

/** Moves the CSS timeline of the track by a distance, so the loop stays endless both ways. */
function moveTrack(viewport: HTMLElement, distance: number) {
  const track = viewport.firstElementChild;
  const animation = getTrackAnimation(viewport);
  const duration = Number(animation?.effect?.getComputedTiming().duration);
  if (!track || !animation || !duration) return;

  const loopWidth = track.scrollWidth / 2;
  const time = Number(animation.currentTime) - (distance / loopWidth) * duration;
  animation.currentTime = ((time % duration) + duration) % duration;
}

/**
 * Hand control for the marquee. CSS runs the animation; this only changes its speed and shifts its
 * timeline, without rendering. Hovering slows it to a stop, dragging moves it, and a click stops or
 * restarts it.
 */
export function HeroMarqueeViewport({ children }: { children: ReactNode }) {
  const control = useRef({ hovered: false, dragging: false, stopped: false, x: 0, moved: 0 });
  const frame = useRef(0);

  function updateSpeed(viewport: HTMLElement) {
    cancelAnimationFrame(frame.current);
    const animation = getTrackAnimation(viewport);
    if (!animation) return;

    const { hovered, dragging, stopped } = control.current;
    if (dragging) {
      animation.playbackRate = 0;
      return;
    }

    const from = animation.playbackRate;
    const to = hovered || stopped ? 0 : 1;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(Math.max((now - start) / EASE_DURATION, 0), 1);
      animation.playbackRate = from + (to - from) * progress * (2 - progress);
      if (progress < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  function handleHover(event: PointerEvent<HTMLDivElement>, hovered: boolean) {
    if (event.pointerType !== "mouse") return;
    control.current.hovered = hovered;
    updateSpeed(event.currentTarget);
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    Object.assign(control.current, { dragging: true, x: event.clientX, moved: 0 });
    updateSpeed(event.currentTarget);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!control.current.dragging) return;
    const distance = event.clientX - control.current.x;
    control.current.x = event.clientX;
    control.current.moved += Math.abs(distance);
    moveTrack(event.currentTarget, distance);
  }

  function handlePointerEnd(event: PointerEvent<HTMLDivElement>) {
    if (!control.current.dragging) return;
    control.current.dragging = false;
    const isClick = event.type === "pointerup" && control.current.moved < CLICK_TOLERANCE;
    if (isClick) control.current.stopped = !control.current.stopped;
    updateSpeed(event.currentTarget);
  }

  function handleWheel(event: WheelEvent<HTMLDivElement>) {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      moveTrack(event.currentTarget, -event.deltaX);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") moveTrack(event.currentTarget, KEYBOARD_STEP);
    else if (event.key === "ArrowRight") moveTrack(event.currentTarget, -KEYBOARD_STEP);
    else if (event.key === " ") {
      control.current.stopped = !control.current.stopped;
      updateSpeed(event.currentTarget);
    } else return;
    event.preventDefault();
  }

  return (
    <div
      role="group"
      aria-label="Skills banner. Arrow keys move it, Space stops or restarts it."
      tabIndex={0}
      onPointerEnter={(event) => handleHover(event, true)}
      onPointerLeave={(event) => handleHover(event, false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onWheel={handleWheel}
      onKeyDown={handleKeyDown}
      className="flex min-h-15 touch-pan-y items-center overflow-hidden overscroll-x-contain pl-3 select-none focus-visible:outline-2 focus-visible:-outline-offset-6 focus-visible:outline-signal motion-safe:cursor-grab motion-safe:active:cursor-grabbing motion-reduce:py-3 lg:min-h-18 lg:pl-8.25"
    >
      {children}
    </div>
  );
}
