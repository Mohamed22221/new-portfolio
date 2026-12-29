import {
  backendSteps,
  skillsIntro,
} from "@/features/home-landing/components/skills/skills-content";
import { cn } from "@/lib/utils/cn";

/** A paper note with the backend skills I use and the ones I'm adding, in order. */
export function BackendCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative rounded-[17px] border-2 border-ink bg-ivory px-3.5 pt-2.5 pb-3.5 text-ink shadow-[3px_3px_0_0_#bfebd6] tablet:rounded-[24px] tablet:px-6.5 tablet:pt-4 tablet:pb-5 tablet:shadow-[6px_6px_0_0_#bfebd6] lg:pt-3.5 lg:pb-4",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute -top-3 left-5.5 h-3.5 w-16 -rotate-5 bg-[#ffde6f]/86 tablet:-top-4 tablet:left-11.5 tablet:h-6.75 tablet:w-27"
      />

      <ol className="group/steps">
        {backendSteps.map(({ name, icon: Icon, iconClassName, isInUse }, index) => (
          <li
            key={name}
            className="relative flex h-8 items-center font-heading before:absolute before:top-1/2 before:left-2.5 before:h-full before:w-0.5 before:bg-[#98968f] last:before:hidden tablet:h-10.5 tablet:before:left-3.25 lg:h-9.25"
          >
            <span
              className={cn(
                "relative grid size-5.5 shrink-0 place-items-center rounded-full border-[1.5px] border-ink text-[11.5px] font-semibold tablet:size-7 tablet:text-[13px] lg:text-sm",
                isInUse ? "bg-[#b4f1d2]" : "bg-paper",
              )}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <Icon
              className={cn(
                "ml-[clamp(0.375rem,2.2vw,1rem)] size-5 shrink-0 tablet:ml-7.5 tablet:size-7",
                iconClassName,
              )}
            />
            <span className="ml-[clamp(0.375rem,2.2vw,0.625rem)] text-[clamp(0.75rem,3.9vw,1rem)] font-bold tracking-[-0.02em] whitespace-nowrap tablet:ml-4.75 tablet:text-[23px] tablet:tracking-[-0.04em] lg:text-[clamp(1.125rem,1.85vw,1.4375rem)]">
              {name}
            </span>
            <span
              className={cn(
                "ml-auto grid h-5.5 w-[clamp(4.125rem,21vw,6.1875rem)] place-items-center rounded-full font-sans text-xs font-semibold tracking-[-0.01em] tablet:h-8 tablet:w-36 tablet:text-sm lg:h-7 lg:w-[clamp(5.5rem,10vw,9rem)]",
                isInUse ? "bg-[#bff3dd]" : "bg-[#eeebe2]",
              )}
            >
              {isInUse ? "Using now" : "Up next"}
            </span>
          </li>
        ))}
      </ol>

      <p className="mt-1.5 flex items-center gap-2.5 border-t border-[#c9c6bb] pt-3 font-heading text-[clamp(0.9375rem,4.6vw,1.125rem)] font-bold tracking-[-0.03em] tablet:mt-2 tablet:gap-5.5 tablet:pt-4.5 tablet:text-[clamp(1.25rem,1.95vw,1.75rem)] tablet:tracking-[-0.04em] lg:pt-3.5">
        <span className="rounded-md bg-[#ffe27c] px-3 py-1.25 text-xs tracking-normal uppercase tablet:px-4.5 tablet:py-1.5 tablet:text-sm">
          Goal
        </span>
        {skillsIntro.goal}
      </p>
    </div>
  );
}
