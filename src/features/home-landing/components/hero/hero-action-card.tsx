import { buttonVariants } from "@/components/ui/button";
import { ArrowRightIcon } from "@/constants/icons/global";
import type { HeroAction } from "@/features/home-landing/components/hero/hero-content";
import { cn } from "@/lib/utils/cn";

/** The title's link covers the whole card, so the card is one target and one tab stop. */
export function HeroActionCard({
  title,
  description,
  href,
  icon: Icon,
  arrowClassName,
  iconClassName,
}: HeroAction) {
  return (
    <article className="group relative flex h-full min-h-17 items-center gap-2.5 rounded-[17px] border-[1.15px] border-border bg-card/93 py-1.5 pr-3.5 pl-3 text-card-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ring min-[26rem]:gap-3 min-[26rem]:pr-4.5 min-[26rem]:pl-4 tablet:min-h-[clamp(4.25rem,11.5dvh,6.625rem)] tablet:rounded-[23px] lg:min-h-[clamp(5rem,14.5dvh,6.625rem)] xl:gap-3.5 xl:px-5 dark:bg-card tablet-portrait:min-h-[clamp(5rem,14dvh-3.4rem,9rem)] tablet-portrait:gap-5 tablet-portrait:px-6">
      <Icon
        className={cn(
          "size-13 motion-safe:group-hover:animate-float tablet:size-14 xl:size-16 tablet-portrait:size-16",
          iconClassName,
        )}
      />

      <div className="min-w-0 flex-1 pb-1">
        <h3 className="font-heading text-lg leading-[1.276] font-bold tracking-[-0.02em] xl:text-[22px] xl:leading-[1.276] tablet-portrait:text-[26px]">
          <a
            href={href}
            className="outline-none after:absolute after:inset-0 after:rounded-[inherit]"
          >
            {title}
          </a>
        </h3>
        <p className="mt-0.75 text-[13px] leading-[1.21] tracking-[-0.01em] text-copy xl:text-sm xl:leading-[1.21] tablet-portrait:text-[17px]">
          {description}
        </p>
      </div>

      <span
        aria-hidden="true"
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          "w-9.75 rounded-full border border-ink text-ink xl:w-12 tablet-portrait:w-15",
          arrowClassName,
        )}
      >
        <ArrowRightIcon className="size-6 transition-transform duration-200 group-hover:translate-x-0.75 motion-reduce:transition-none" />
      </span>
    </article>
  );
}
