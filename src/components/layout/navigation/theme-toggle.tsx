"use client";

import { useTheme } from "next-themes";
import { flushSync } from "react-dom";

import { MoonIcon, SunIcon } from "@/constants/icons/global";
import { playThemeSound } from "@/lib/utils/play-theme-sound";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  function toggleTheme() {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    const applyTheme = () => setTheme(nextTheme);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    playThemeSound(nextTheme);

    if (reduceMotion || !("startViewTransition" in document)) {
      applyTheme();
      return;
    }

    // The browser's default view transition is the 250ms dissolve from the design.
    document.startViewTransition(() => flushSync(applyTheme));
  }

  // Both states are rendered and CSS shows one, so the server HTML is right for either theme.
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="group flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full outline-none lg:size-11"
    >
      <span className="flex size-8 items-center justify-center rounded-full border-[1.35px] border-ink bg-sky text-ink group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-ring lg:size-9.5 dark:bg-butter">
        <MoonIcon className="size-4.75 transition-transform duration-200 group-hover:scale-112 motion-reduce:transition-none lg:size-5.5 dark:hidden" />
        <SunIcon className="hidden size-4.75 transition-transform duration-200 group-hover:scale-112 motion-reduce:transition-none lg:size-5.5 dark:block" />
      </span>
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only not-dark:hidden">Switch to light mode</span>
    </button>
  );
}
