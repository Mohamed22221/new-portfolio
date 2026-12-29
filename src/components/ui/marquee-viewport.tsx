"use client";

import {
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useRef,
  type WheelEvent,
} from "react";

import { cn } from "@/lib/utils/cn";

/** Movement in pixels below which a press counts as a click. */
const CLICK_TOLERANCE = 5;
const KEYBOARD_STEP = 120;
/** Time in milliseconds to slow to a stop or get back up to speed. */
const EASE_DURATION = 450;

type Axis = "x" | "y";

/** The running loops inside the viewport, without the transitions of what they carry. */
function getLoops(viewport: HTMLElement) {
  return viewport
    .getAnimations({ subtree: true })
    .filter(
      (animation): animation is CSSAnimation =>
        animation instanceof CSSAnimation && animation.animationName.startsWith("marquee"),
    );
}

/** Moves the CSS timeline of each track by a distance, so the loops stay endless both ways. */
function moveTracks(viewport: HTMLElement, distance: number, axis: Axis) {
  for (const animation of getLoops(viewport)) {
    const effect = animation.effect;
    if (!(effect instanceof KeyframeEffect) || !effect.target) continue;

    const { duration, direction } = effect.getComputedTiming();
    const track = effect.target;
    const loopLength = (axis === "x" ? track.scrollWidth : track.scrollHeight) / 2;
    const length = Number(duration);
    if (!loopLength || !length) continue;

    const sign = direction === "reverse" ? 1 : -1;
    const time = Number(animation.currentTime) + sign * (distance / loopLength) * length;
    animation.currentTime = ((time % length) + length) % length;
  }
}

interface MarqueeViewportProps {
  /** Its accessible name. Say what it shows and that Space stops it. */
  label: string;
  /** The way its tracks move. */
  axis?: Axis;
  className?: string;
  children: ReactNode;
}

/**
 * Hand control for everything inside it that runs a `marquee` animation. CSS runs the animation;
 * this only changes its speed and shifts its timeline, without rendering. Hovering slows it to a
 * stop, dragging moves it, and a click stops or restarts it. The page keeps its own vertical swipe.
 */
export function MarqueeViewport({ label, axis = "x", className, children }: MarqueeViewportProps) {
  const control = useRef({ hovered: false, dragging: false, stopped: false, from: 0, moved: 0 });
  const frame = useRef(0);

  function updateSpeed(viewport: HTMLElement) {
    cancelAnimationFrame(frame.current);
    const loops = getLoops(viewport);
    if (loops.length === 0) return;

    const setSpeed = (speed: number) => loops.forEach((loop) => (loop.playbackRate = speed));
    const { hovered, dragging, stopped } = control.current;
    if (dragging) {
      setSpeed(0);
      return;
    }

    const from = loops[0].playbackRate;
    const to = hovered || stopped ? 0 : 1;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(Math.max((now - start) / EASE_DURATION, 0), 1);
      setSpeed(from + (to - from) * progress * (2 - progress));
      if (progress < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  function getPosition(event: PointerEvent) {
    return axis === "x" ? event.clientX : event.clientY;
  }

  function handleHover(event: PointerEvent<HTMLDivElement>, hovered: boolean) {
    if (event.pointerType !== "mouse") return;
    control.current.hovered = hovered;
    updateSpeed(event.currentTarget);
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    Object.assign(control.current, { dragging: true, from: getPosition(event), moved: 0 });
    updateSpeed(event.currentTarget);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!control.current.dragging) return;
    const distance = getPosition(event) - control.current.from;
    control.current.from += distance;
    control.current.moved += Math.abs(distance);
    moveTracks(event.currentTarget, distance, axis);
  }

  function handlePointerEnd(event: PointerEvent<HTMLDivElement>) {
    if (!control.current.dragging) return;
    control.current.dragging = false;
    const isClick = event.type === "pointerup" && control.current.moved < CLICK_TOLERANCE;
    if (isClick) control.current.stopped = !control.current.stopped;
    updateSpeed(event.currentTarget);
  }

  function handleWheel(event: WheelEvent<HTMLDivElement>) {
    if (axis === "x" && Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      moveTracks(event.currentTarget, -event.deltaX, axis);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const [back, forward] = axis === "x" ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];

    if (event.key === back) moveTracks(event.currentTarget, KEYBOARD_STEP, axis);
    else if (event.key === forward) moveTracks(event.currentTarget, -KEYBOARD_STEP, axis);
    else if (event.key === " ") {
      control.current.stopped = !control.current.stopped;
      updateSpeed(event.currentTarget);
    } else return;
    event.preventDefault();
  }

  return (
    <div
      role="group"
      aria-label={label}
      tabIndex={0}
      data-marquee=""
      onPointerEnter={(event) => handleHover(event, true)}
      onPointerLeave={(event) => handleHover(event, false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onWheel={handleWheel}
      onKeyDown={handleKeyDown}
      className={cn(
        "flex touch-pan-y overflow-hidden overscroll-x-contain select-none focus-visible:outline-2 motion-safe:cursor-grab motion-safe:active:cursor-grabbing",
        className,
      )}
    >
      {children}
    </div>
  );
}
