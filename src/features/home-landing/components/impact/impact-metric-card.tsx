import { ArrowUpRightIcon } from "@/constants/icons/global";
import type { ImpactMetric } from "@/features/home-landing/components/impact/impact-content";
import { ImpactTally } from "@/features/home-landing/components/impact/impact-tally";
import { ImpactValue } from "@/features/home-landing/components/impact/impact-value";
import { cn } from "@/lib/utils/cn";

/**
 * One group of the metrics list. It follows the theme, like the About cards. Raised, it lifts like a
 * sheet of paper and fills with its own pastel in both themes. The `after` layer then covers the spot
 * the card left, so the pointer can't fall off its edge.
 */
export function ImpactMetricCard({
  value,
  label,
  description,
  href,
  icon: Icon,
  tally,
  cardClassName,
  accentClassName,
  iconClassName,
}: ImpactMetric) {
  return (
    <div
      className={cn(
        "group/metric relative isolate flex flex-col items-center border-2 border-border bg-popover px-1 pt-3 pb-3.5 text-center text-popover-foreground shadow-offset-sm lg:border-3 lg:pt-4 lg:pb-5.5 lg:shadow-offset tablet-portrait:py-6 tablet-portrait:lg:py-4",
        "transition-[translate,rotate,box-shadow,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] after:absolute after:inset-0 after:-z-1 motion-reduce:transition-none raised:border-ink raised:text-ink",
        "motion-safe:raised:-translate-x-0.75 motion-safe:raised:-translate-y-1 motion-safe:raised:-rotate-1 motion-safe:raised:shadow-[8px_9px_0_0_black] motion-safe:raised:after:-right-3 motion-safe:raised:after:-bottom-4 motion-safe:lg:raised:-translate-x-1.5 motion-safe:lg:raised:-translate-y-2 motion-safe:lg:raised:shadow-[16px_18px_0_0_black]",
        "nth-2:[--card-delay:120ms] nth-3:[--card-delay:240ms] nth-4:[--card-delay:360ms]",
        cardClassName,
      )}
    >
      <dt className="order-2 mt-1.5 font-heading text-[clamp(0.6875rem,3.1vw,0.8125rem)] leading-[1.3] font-bold whitespace-nowrap uppercase sm:text-sm tablet:text-base lg:mt-3.5 lg:text-[clamp(0.875rem,1.25vw,1.125rem)]">
        {label}
      </dt>
      <dd className="order-1 flex flex-col items-center">
        <span
          aria-hidden="true"
          className={cn(
            "grid size-10.5 place-items-center border-2 border-ink text-ink shadow-[2px_2px_0_0_var(--color-ink)] tablet:size-14 lg:size-15.5 lg:border-[2.5px] lg:shadow-[3px_3px_0_0_var(--color-ink)]",
            accentClassName,
            "transition-[background-color,rotate,scale] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-raised/metric:bg-paper motion-safe:group-raised/metric:scale-108 motion-safe:group-raised/metric:rotate-5 motion-reduce:transition-none",
          )}
        >
          <Icon
            className={cn(
              "size-6 fill-none transition-[rotate,scale,transform] duration-300 tablet:size-7.5 lg:size-8.5",
              iconClassName,
            )}
          />
        </span>
        <span className="mt-2 font-heading text-[2.875rem] leading-[1.1] font-bold tracking-[-0.05em] [--enter-delay:var(--card-delay,0s)] tablet:text-6xl lg:mt-3 lg:text-[clamp(3rem,2.92vw,4.375rem)] lg:leading-none">
          <ImpactValue value={value} />
        </span>
      </dd>
      <dd className="order-3 mt-1.5 text-[clamp(0.6875rem,3.1vw,0.8125rem)] text-copy group-raised/metric:text-body-ink sm:text-sm lg:mt-2 lg:text-[clamp(0.875rem,1.12vw,1rem)]">
        {href ? (
          // Its `after` layer covers the card, so all of it is the link.
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 underline underline-offset-3 outline-none after:absolute after:-inset-0.5 focus-visible:after:outline-2 focus-visible:after:outline-offset-3 focus-visible:after:outline-butter lg:after:-inset-0.75"
          >
            {description}
            <span className="sr-only"> profile (opens in a new tab)</span>
            <ArrowUpRightIcon className="size-[1.1em]" />
          </a>
        ) : (
          description
        )}
        <ImpactTally tally={tally} accentClassName={accentClassName} />
      </dd>
    </div>
  );
}
