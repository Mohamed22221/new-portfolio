import { type RefObject, useEffect } from "react";

/**
 * Plays an element's entrance once, the first time it scrolls into view. `data-entrance` is
 * `waiting` while the first frame must hold and `playing` when it runs. Without the attribute the
 * element shows its final state, which is also what a visitor gets without JavaScript.
 */
export function useEntrance(target: RefObject<HTMLElement | null>, threshold = 0.3) {
  useEffect(() => {
    const element = target.current;
    if (!element || element.dataset.entrance) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          element.dataset.entrance = "waiting";
          return;
        }
        // An element that is already on screen when the page loads stays as it is.
        if (element.dataset.entrance) element.dataset.entrance = "playing";
        observer.disconnect();
      },
      { threshold },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [target, threshold]);
}
