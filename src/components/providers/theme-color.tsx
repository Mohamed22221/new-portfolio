"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";

import { siteConfig } from "@/config/site";

/**
 * Keeps the browser and system bars in the color of the top bar. The theme is the visitor's choice
 * here, not the system's, so a media query can't do it.
 */
export function ThemeColor() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const color = siteConfig.themeColors[resolvedTheme === "dark" ? "dark" : "light"];
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
  }, [resolvedTheme]);

  return null;
}
