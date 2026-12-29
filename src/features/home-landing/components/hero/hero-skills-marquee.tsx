import type { ComponentProps } from "react";

import { Surface } from "@/components/layout/surface";
import { MarqueeViewport } from "@/components/ui/marquee-viewport";
import { heroSkills } from "@/features/home-landing/components/hero/hero-content";
import { cn } from "@/lib/utils/cn";

/** Built once, so both groups share one copy in the data React sends to the browser. */
const skills = heroSkills.map(({ label, icon: Icon }) => (
  <li key={label} className="flex items-center gap-x-5.5 lg:gap-x-7.5 motion-reduce:lg:gap-x-3">
    <span className="uppercase">{label}</span>
    <Icon className="size-5.5 text-signal lg:size-7.5 motion-reduce:lg:size-5.5" />
  </li>
));

/** Its trailing padding equals its gap, so two groups in a row keep one even rhythm. */
function SkillGroup({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul
      className={cn(
        "flex shrink-0 items-center justify-around gap-x-5.5 pr-5.5 motion-safe:min-w-screen lg:gap-x-7.5 lg:pr-7.5 motion-reduce:lg:gap-x-5.5",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Full-width torn band. The track holds two identical groups and moves by one of them, so the
 * loop has no visible join. Visitors can stop it or drag it. With reduced motion, one group stays
 * and wraps.
 */
export function HeroSkillsMarquee() {
  return (
    <div className="relative isolate min-h-15 shrink-0 lg:min-h-18">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-1 bg-torn-edge-top bg-position-[0_0] bg-repeat-x"
      />
      <Surface variant="midnight" className="inset-y-1" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1 bg-torn-edge-bottom bg-position-[0_0] bg-repeat-x"
      />

      <MarqueeViewport
        label="Skills banner. Arrow keys move it, Space stops or restarts it."
        className="min-h-15 items-center pl-3 focus-visible:-outline-offset-6 focus-visible:outline-signal motion-reduce:py-3 lg:min-h-18 lg:pl-8.25"
      >
        <div className="flex w-max font-marquee text-[25px] leading-normal whitespace-nowrap text-paper [--marquee-duration:28s] motion-safe:animate-marquee motion-reduce:w-full lg:text-[34px] motion-reduce:lg:text-[25px]">
          <SkillGroup
            aria-label="Skills"
            className="motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center"
          >
            {skills}
          </SkillGroup>
          <SkillGroup aria-hidden="true" className="motion-reduce:hidden">
            {skills}
          </SkillGroup>
        </div>
      </MarqueeViewport>
    </div>
  );
}
