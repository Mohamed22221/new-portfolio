import { cva, type VariantProps } from "class-variance-authority";
import Image from "next/image";

import type { Project } from "@/features/home-landing/components/projects/projects-content";
import { cn } from "@/lib/utils/cn";

/*
 * Every position is a share of the poster, so the two captures keep their arrangement at any size.
 * The wide arrangement is used in cards and on narrow slides, and the tall one on wide slides.
 */
const posterVariants = cva(
  "relative w-full overflow-hidden border-[1.1px] border-ink bg-linear-135 via-57%",
  {
    variants: {
      layout: {
        slide: "aspect-350/162 rounded-[13px] lg:aspect-405/469 lg:rounded-[18px]",
        card: "aspect-322/186 rounded-[13px] tablet:rounded-[18px]",
      },
    },
  },
);

const ringsVariants = cva("absolute w-[137.4%] max-w-none text-paper", {
  variants: {
    layout: {
      slide: "-top-[20%] -left-[11.5%] lg:-top-[7%] lg:-left-[10.2%] lg:w-[121.5%]",
      card: "-top-[5.8%] -left-[11.5%]",
    },
  },
});

const desktopVariants = cva(
  "absolute rounded-[clamp(0.25rem,2.2cqw,0.5rem)] border-paper shadow-[0_13px_24px_rgb(5_10_26/35%)]",
  {
    variants: {
      layout: {
        slide:
          "top-[9%] left-[6.8%] w-[60.7%] border-[1.8px] lg:top-[11.6%] lg:left-[4.6%] lg:w-[87.4%] lg:origin-top-left lg:-rotate-4",
        card: "top-[13.4%] left-[3.8%] w-[65%] border tablet:border-[1.8px]",
      },
    },
  },
);

const mobileVariants = cva(
  "absolute origin-top-left rotate-4 rounded-[clamp(0.5rem,4.4cqw,0.875rem)] border-brand-navy shadow-[0_13px_24px_rgb(5_10_26/35%)]",
  {
    variants: {
      layout: {
        slide:
          "top-[5%] left-[72.8%] w-[20.1%] border-[3.7px] lg:top-[39.6%] lg:left-[62%] lg:w-[30.3%]",
        card: "top-[6.5%] left-[69.7%] w-[23.4%] border-2 tablet:border-[3.9px]",
      },
    },
  },
);

interface ProjectPosterProps extends Required<VariantProps<typeof posterVariants>> {
  layout: "slide" | "card";
  project: Project;
}

/** The desktop and phone captures of a project on its own gradient. */
export function ProjectPoster({ project, layout }: ProjectPosterProps) {
  const { id, name, domain, posterClassName, desktopHeight, mobileHeight } = project;
  const isSlide = layout === "slide";

  return (
    <div className={cn("@container", posterVariants({ layout }), posterClassName)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 492 492"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
        className={ringsVariants({ layout })}
      >
        {[171, 190, 208.5, 227.5, 245.5].map((radius) => (
          <circle key={radius} cx="246" cy="246" r={radius} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <Image
        src={`/images/projects/${id}-desktop.avif`}
        alt={`${name} on a desktop screen`}
        width={1080}
        height={desktopHeight}
        sizes={
          isSlide
            ? "(min-width: 64rem) 360px, 61vw"
            : "(min-width: 64rem) 212px, (min-width: 44rem) 31vw, 30vw"
        }
        draggable={false}
        className={desktopVariants({ layout })}
      />
      <Image
        src={`/images/projects/${id}-mobile.avif`}
        alt={`${name} on a phone`}
        width={390}
        height={mobileHeight}
        sizes={isSlide ? "(min-width: 64rem) 123px, 20vw" : "(min-width: 44rem) 80px, 11vw"}
        draggable={false}
        className={mobileVariants({ layout })}
      />
      {isSlide && (
        <span
          aria-hidden="true"
          className="absolute bottom-[6.6%] left-[6.2%] text-[clamp(0.875rem,3.9cqw,1rem)] font-semibold tracking-[-0.01em] text-ink max-lg:hidden"
        >
          {domain}
        </span>
      )}
    </div>
  );
}
