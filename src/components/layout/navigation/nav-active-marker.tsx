"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import type { NavItem } from "@/config/navigation";
import { useActiveSection } from "@/hooks/use-active-section";

interface NavActiveMarkerProps extends Pick<NavItem, "href" | "sections"> {
  /** Marks this item as current before any section is found, so the server HTML has one. */
  isDefault?: boolean;
}

/**
 * Put this inside a nav link, in its own `<Suspense fallback={null}>`. While the link is current it
 * renders `data-active`, which the link reads with `has-data-active:`, and sets `aria-current`.
 */
export function NavActiveMarker({ href, sections, isDefault = false }: NavActiveMarkerProps) {
  const markerRef = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();
  const activeSection = useActiveSection(sections);

  const path = href.split("#")[0] || "/";
  const isOnRoute = pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));
  const isOnSection = activeSection ? sections?.includes(activeSection) : isDefault;
  const isActive = isOnRoute && (sections ? Boolean(isOnSection) : true);
  const currentType = sections ? "location" : "page";

  // The link is server-rendered, so its attribute has to be set from here.
  useEffect(() => {
    const link = markerRef.current?.closest("a");
    if (!isActive || !link) return;

    link.setAttribute("aria-current", currentType);
    return () => link.removeAttribute("aria-current");
  }, [isActive, currentType]);

  return isActive ? <span ref={markerRef} hidden data-active="" /> : null;
}
