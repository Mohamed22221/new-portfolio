import { Section } from "@/components/layout/section";
import { Container } from "@/components/providers/container";
import { buttonVariants } from "@/components/ui/button";
import { SectionLink } from "@/components/ui/section-link";
import { ArrowRightIcon } from "@/constants/icons/global";
import { BackendCard } from "@/features/home-landing/components/skills/backend-card";
import { skillsIntro } from "@/features/home-landing/components/skills/skills-content";
import { SkillsWall } from "@/features/home-landing/components/skills/skills-wall";
import { cn } from "@/lib/utils/cn";

export function SkillsSection() {
  return (
    <Section id="skills" surface="midnight" aria-labelledby="skills-title">
      <Container className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-[clamp(2.5rem,5vw,4.5rem)]">
        <div>
          <h2
            id="skills-title"
            className="font-heading text-[clamp(1.75rem,9.1vw,2.4375rem)] leading-[1.2] font-bold tracking-[-0.03em] whitespace-nowrap tablet:text-6xl lg:text-[clamp(2.375rem,4vw,3.75rem)] lg:tracking-[-0.04em]"
          >
            {skillsIntro.title}
          </h2>
          <p className="mt-1 max-w-140 text-[13px] leading-[1.4] tracking-[-0.01em] text-pretty text-midnight-copy tablet:mt-2 tablet:text-lg lg:text-[clamp(1rem,1.3vw,1.1875rem)]">
            {skillsIntro.description}
          </p>
        </div>

        <BackendCard className="mt-6 mr-0.75 lg:mt-6 lg:mr-1.5" />

        <SkillsWall className="mt-5 tablet:mt-8 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:aspect-[100/107] lg:self-center xl:aspect-auto xl:h-0 xl:min-h-full xl:self-auto" />

        <SectionLink
          href="/#projects"
          className={cn(
            buttonVariants({ variant: "ghost" }),
            "group/link mt-4 h-11.5 justify-self-center rounded-full border-2 border-ink bg-[#ffeaa1] text-sm font-semibold text-ink hover:bg-butter hover:text-ink has-[>svg]:px-6 lg:mt-5 lg:h-11.5 lg:justify-self-start lg:text-base lg:has-[>svg]:px-8 dark:hover:bg-butter dark:hover:text-ink",
          )}
        >
          See projects
          <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover/link:translate-x-1 motion-reduce:transition-none" />
        </SectionLink>
      </Container>
    </Section>
  );
}
