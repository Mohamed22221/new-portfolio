import Image from "next/image";

import { Reel } from "@/components/ui/reel";
import { siteConfig } from "@/config/site";
import { heroIntro } from "@/features/home-landing/components/hero/hero-content";
import { HeroFocusText } from "@/features/home-landing/components/hero/hero-focus-text";

/**
 * On page load the text is blurred, then sharpens in order: greeting, portrait, name, role, and
 * description. The heading is split into letters, so screen readers get a plain copy instead. The
 * type scales with the viewport below 430px, so the greeting stays on one line.
 */
export function HeroIntro() {
  const { greeting, firstName, role, description, descriptionExtra } = heroIntro;
  const lastName = siteConfig.name.slice(firstName.length);
  const introduction = `I’m ${firstName}`;

  return (
    <div className="text-center">
      <h1 className="font-heading font-bold">
        <span className="sr-only">
          {`${greeting} I’m ${siteConfig.name}. ${role.level} ${role.focuses[0].label} ${role.title}`}
        </span>
        <span
          aria-hidden="true"
          className="flex items-center justify-center gap-[0.25em] text-[clamp(1.25rem,7.44vw,2rem)] tracking-[-0.05em] whitespace-nowrap sm:text-[2.75rem] tablet:gap-[0.275em] tablet:font-sans tablet:text-[clamp(2.25rem,min(6.3vw,6.6dvh),3.625rem)] tablet:font-medium lg:text-hero-greeting tablet-portrait:text-[clamp(2.75rem,6.5vw,4.5rem)]"
        >
          <span className="[--enter-delay:0.3s]">
            <HeroFocusText>{greeting}</HeroFocusText>
          </span>
          <Image
            src="/images/hero/mohamed-hamdy.webp"
            alt=""
            width={94}
            height={94}
            loading="eager"
            quality={90}
            sizes="(max-width: 639px) 54px, 128px"
            className="size-[1.6875em] shrink-0 rounded-full border-[1.4px] border-ink bg-sky object-cover [--enter-delay:0.55s] motion-safe:animate-pop lg:size-[1.3623em]"
          />
          <span className="[--enter-delay:0.7s]">
            <HeroFocusText>{introduction}</HeroFocusText>
            <span className="max-tablet:sr-only max-tablet:**:animate-none">
              <HeroFocusText startStep={introduction.length}>{lastName}</HeroFocusText>
            </span>
            <HeroFocusText startStep={introduction.length + lastName.length}>.</HeroFocusText>
          </span>
        </span>
        <span
          aria-hidden="true"
          className="mx-auto mt-2.75 block w-fit text-[clamp(1.625rem,9.77vw,2.625rem)] leading-[1.048] tracking-[-0.05em] [--enter-delay:1.25s] sm:text-[3.375rem] tablet:text-[clamp(2.625rem,min(7.3vw,7.7dvh),4.25rem)] lg:mt-2.25 lg:text-hero-role lg:leading-[1.18] tablet-portrait:mt-3 tablet-portrait:text-[clamp(3.125rem,7.7vw,5.25rem)]"
        >
          <HeroFocusText>{role.level}</HeroFocusText>{" "}
          <span className="inline-block text-signal [--focus-duration:0.95s] [-webkit-text-stroke:0.055em_var(--color-ink)] [paint-order:stroke_fill] reveal-step-7 motion-safe:animate-focus dark:[-webkit-text-stroke:0]">
            <Reel items={role.focuses} className="motion-safe:animate-role-reel" />
          </span>{" "}
          <HeroFocusText startStep={14}>{role.title}</HeroFocusText>
        </span>
      </h1>

      {/* On phones and tablets this is one wrapping paragraph. From lg each sentence is its own line. */}
      <p className="mx-auto mt-6.5 max-w-95.5 text-[15px] leading-[1.533] tracking-[-0.01em] text-balance text-copy [--enter-delay:1.85s] sm:max-w-md sm:text-lg tablet:max-w-160 tablet:text-[clamp(1rem,2.3dvh,1.25rem)] lg:mt-7 lg:max-w-none lg:text-[clamp(1rem,1.53vw,1.375rem)] lg:leading-[1.545] lg:tracking-[-0.02em] lg:text-wrap tablet:landscape:max-w-208 lg:landscape:max-w-none tablet-portrait:max-w-190 tablet-portrait:text-[clamp(1.125rem,min(2.15dvh,2.8vw),1.625rem)] tablet-portrait:text-balance">
        <span className="lg:block tablet-portrait:inline">
          <HeroFocusText by="word">{description}</HeroFocusText>{" "}
        </span>
        <span className="max-tablet:sr-only max-tablet:**:animate-none lg:block tablet-portrait:inline">
          <HeroFocusText by="word" startStep={description.split(" ").length}>
            {descriptionExtra}
          </HeroFocusText>
        </span>
      </p>
    </div>
  );
}
