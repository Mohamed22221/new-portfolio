import { ArrowUpRightIcon } from "@/constants/icons/global";
import { contactLinks } from "@/features/home-landing/components/contact/contact-content";
import { cn } from "@/lib/utils/cn";

export function ContactLinks({ className }: { className?: string }) {
  return (
    <ul
      className={cn(
        "grid gap-3 min-[24rem]:grid-cols-2 tablet:gap-x-4.5 tablet:gap-y-3.25",
        className,
      )}
    >
      {contactLinks.map(({ label, value, href, icon: Icon, iconClassName }) => {
        const isExternal = href.startsWith("https:");

        return (
          <li key={label}>
            <a
              href={href}
              {...(isExternal && { target: "_blank", rel: "noreferrer" })}
              className="group/contact relative grid grid-cols-[auto_1fr] items-center gap-x-2 gap-y-1.5 rounded-[13px] border-[1.4px] border-ink bg-paper p-2 pb-3 text-ink shadow-[2px_2px_0_0_var(--color-ink)] transition-[translate,box-shadow] outline-none hover:-translate-0.5 hover:shadow-[4px_4px_0_0_var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring motion-reduce:transition-none tablet:gap-x-3.5 tablet:gap-y-0 tablet:p-2.5 lg:py-2 dark:border-line dark:bg-raised dark:text-ivory"
            >
              <span
                className={cn(
                  "grid size-6.25 place-items-center rounded-lg border border-ink text-ink tablet:row-span-2 tablet:size-11 tablet:rounded-xl",
                  iconClassName,
                )}
              >
                <Icon className="size-3.75 tablet:size-5.5" />
              </span>
              <span className="text-[13px] font-semibold tablet:self-end tablet:text-sm">
                {label}
                {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
              </span>
              <span className="text-[clamp(0.6875rem,2.82vw,0.8125rem)] tracking-[-0.03em] max-tablet:col-span-2 tablet:self-start tablet:text-[17px] tablet:tracking-[-0.01em] lg:text-[clamp(0.8125rem,1.18vw,1.0625rem)]">
                {value}
              </span>
              <ArrowUpRightIcon className="absolute top-3.5 right-3 size-4 transition-transform duration-200 group-hover/contact:translate-x-0.5 group-hover/contact:-translate-y-0.5 motion-reduce:transition-none" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
