"use client";

import { useEffect, useSyncExternalStore } from "react";

// One observer serves every caller. Several nav markers watch the same sections, so each section
// stays observed until its last watcher unmounts.
let observer: IntersectionObserver | null = null;
let activeSection: string | null = null;
const watchers = new Map<Element, number>();
const listeners = new Set<() => void>();

function setActiveSection(id: string | null) {
  if (id === activeSection) return;
  activeSection = id;
  for (const listener of listeners) listener();
}

function watch(section: Element) {
  // The margins shrink the observed area to a line across the middle of the viewport.
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      }
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );

  const count = watchers.get(section) ?? 0;
  watchers.set(section, count + 1);
  if (count === 0) observer.observe(section);
}

function unwatch(section: Element) {
  const count = watchers.get(section) ?? 0;
  if (count > 1) {
    watchers.set(section, count - 1);
    return;
  }

  watchers.delete(section);
  observer?.unobserve(section);

  if (watchers.size === 0) {
    observer?.disconnect();
    observer = null;
    setActiveSection(null);
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Watches the given sections and returns the id of the one crossing the middle of the viewport,
 * across all callers. Returns null on the server and until the first section is found.
 */
export function useActiveSection(sectionIds: readonly string[] | undefined) {
  useEffect(() => {
    const sections = (sectionIds ?? [])
      .map((id) => document.getElementById(id))
      .filter((section) => section !== null);

    sections.forEach(watch);
    return () => sections.forEach(unwatch);
  }, [sectionIds]);

  return useSyncExternalStore(
    subscribe,
    () => activeSection,
    () => null,
  );
}
