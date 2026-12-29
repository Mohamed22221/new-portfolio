import { type MouseEvent, type PointerEvent, useRef } from "react";

/** Mouse travel in pixels before a press counts as a drag. */
const DRAG_START = 5;

/**
 * Lets a mouse drag a horizontal scroller. Touch and trackpads already scroll it natively. While
 * dragging, the element has `data-dragging`, so its styles can turn scroll snapping off.
 */
export function useDragScroll<T extends HTMLElement>() {
  const drag = useRef<{ x: number; scrollLeft: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  function endDrag(event: PointerEvent<T>) {
    suppressClick.current = drag.current?.moved ?? false;
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
  }

  return {
    onPointerDown(event: PointerEvent<T>) {
      suppressClick.current = false;
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag.current = {
        x: event.clientX,
        scrollLeft: event.currentTarget.scrollLeft,
        moved: false,
      };
    },
    onPointerMove(event: PointerEvent<T>) {
      if (!drag.current) return;
      const scroller = event.currentTarget;
      const distance = event.clientX - drag.current.x;

      if (!drag.current.moved) {
        const canScroll = scroller.scrollWidth > scroller.clientWidth;
        if (!canScroll || Math.abs(distance) < DRAG_START) return;
        drag.current.moved = true;
        scroller.setPointerCapture(event.pointerId);
        scroller.dataset.dragging = "";
      }

      scroller.scrollLeft = drag.current.scrollLeft - distance;
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onClickCapture(event: MouseEvent<T>) {
      // The click that ends a drag must not also press what is under the pointer.
      if (!suppressClick.current) return;
      suppressClick.current = false;
      event.stopPropagation();
    },
  };
}
