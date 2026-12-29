"use client";

import { type ReactNode, useState } from "react";

import { CardsViewIcon, CursorIcon, SlidesViewIcon } from "@/constants/icons/global";
import type { IconComponent } from "@/constants/icons/types";
import { ProjectCard } from "@/features/home-landing/components/projects/project-card";
import {
  formatNumber,
  ProjectSlides,
} from "@/features/home-landing/components/projects/project-slides";
import { projects } from "@/features/home-landing/components/projects/projects-content";
import { cn } from "@/lib/utils/cn";

type View = "slides" | "cards";

const views: readonly { id: View; label: string; icon: IconComponent }[] = [
  { id: "slides", label: "Slides", icon: SlidesViewIcon },
  { id: "cards", label: "Cards", icon: CardsViewIcon },
];

/** The projects as slides or as a grid of cards. Picking a card opens the live site. */
export function ProjectsBrowser({ title }: { title: ReactNode }) {
  const [view, setView] = useState<View>("slides");

  return (
    <>
      <div className="flex items-center justify-between gap-2">
        {title}
        <div
          role="group"
          aria-label="Projects view"
          className="relative isolate grid h-11.5 shrink-0 grid-cols-2 items-center rounded-full border-[1.4px] border-ink bg-paper px-1 text-[13px] font-semibold tracking-[-0.01em] text-body-ink lg:h-14 lg:text-base"
        >
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-y-0.75 left-1 -z-1 w-[calc(50%-0.25rem)] rounded-full border-[1.4px] border-ink bg-sky transition-transform duration-300 ease-[cubic-bezier(0.3,1.2,0.4,1)] motion-reduce:transition-none",
              view === "cards" && "translate-x-full",
            )}
          />
          {views.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => setView(id)}
              className="flex h-full w-[clamp(3.25rem,18vw,4.5rem)] cursor-pointer items-center justify-center gap-1.25 rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring lg:w-29.5 lg:gap-2.5"
            >
              <Icon className="size-3 text-[#254b78] max-[22rem]:hidden lg:size-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-2.5 lg:mt-5">
        {view === "slides" ? (
          <ProjectSlides />
        ) : (
          <div className="relative">
            <p className="flex min-h-11 items-center text-[15px] tracking-[-0.01em] text-copy tablet:text-xl lg:min-h-12">
              Pick a project to visit the live site.
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-3.5 gap-y-5 tablet:gap-6 lg:mt-4.25 lg:grid-cols-4">
              {projects.map((project, index) => (
                <li
                  key={project.id}
                  className="[--enter-delay:calc(var(--reveal-step)*70ms)] nth-1:[--reveal-step:0] nth-2:[--reveal-step:1] nth-3:[--reveal-step:2] nth-4:[--reveal-step:3] motion-safe:animate-pop"
                >
                  <ProjectCard project={project} number={formatNumber(index)} />
                </li>
              ))}
            </ul>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-full right-65 -rotate-14 max-lg:hidden"
            >
              <CursorIcon className="size-16 origin-top-left motion-safe:animate-press dark:[&_g]:stroke-ivory" />
            </span>
          </div>
        )}
      </div>
    </>
  );
}
