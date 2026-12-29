import { ProjectLink } from "@/features/home-landing/components/projects/project-link";
import { ProjectPoster } from "@/features/home-landing/components/projects/project-poster";
import type { Project } from "@/features/home-landing/components/projects/projects-content";
import { TechnologyStrip } from "@/features/home-landing/components/projects/technology-strip";
import { cn } from "@/lib/utils/cn";

interface ProjectSlideProps {
  project: Project;
  /** Two digits, such as 01. */
  number: string;
}

/** One project at full width: what I did, what it runs on, and how it looks. */
export function ProjectSlide({ project, number }: ProjectSlideProps) {
  const { name, company, field, description, shortDescription, contributions } = project;

  return (
    <article
      aria-labelledby={`project-${project.id}`}
      className={cn(
        "relative isolate grid h-full grid-cols-1 content-start gap-3.5 rounded-[18px] border-[1.4px] border-border bg-card p-4 pb-5 text-card-foreground tablet:gap-6 tablet:p-6 tablet:pb-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,18.5rem)] lg:content-center lg:items-center lg:gap-8 lg:rounded-[26px] lg:py-7.5 lg:pr-7 lg:pl-9 xl:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] xl:gap-13.5 xl:pr-10 xl:pl-12 min-[88rem]:grid-cols-[minmax(0,1fr)_clamp(20.5rem,16.875vw,25.3125rem)]",
        project.glowClassName,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-1 rounded-[inherit] bg-project-glow dark:opacity-30"
      />

      <div className="max-lg:order-2">
        <p className="flex flex-wrap items-center gap-x-[clamp(0.25rem,2.3vw,0.625rem)] text-[clamp(0.6875rem,3vw,0.75rem)] font-semibold tracking-[-0.01em] whitespace-nowrap text-copy uppercase tablet:text-[15px] lg:gap-x-3.5">
          <span>{number}</span>
          <span aria-hidden="true">/</span>
          <span>{company}</span>
          <span aria-hidden="true">·</span>
          <span>{field}</span>
        </p>
        <h3
          id={`project-${project.id}`}
          className="mt-1.5 font-heading text-[clamp(1.5rem,7.6vw,1.9375rem)] leading-[1.3] font-bold tracking-[-0.04em] tablet:text-5xl lg:text-[clamp(2.5rem,2.54vw,3.8125rem)] lg:leading-[1.21]"
        >
          {name}
        </h3>
        <p className="mt-0.5 text-[15px] leading-[1.35] tracking-[-0.01em] text-copy tablet:mt-1.5 tablet:text-xl lg:text-[clamp(1.125rem,1vw,1.5rem)] lg:font-medium lg:tracking-[-0.04em] lg:text-card-foreground">
          <span className="tablet:hidden">{shortDescription}</span>
          <span className="max-tablet:hidden">{description}</span>
        </p>

        <ul className="mt-3.5 grid grid-cols-2 gap-2.75 tablet:mt-4 tablet:gap-4.5">
          {contributions.map(({ title, icon: Icon, iconClassName, ...contribution }) => (
            <li
              key={title}
              className="rounded-xl border border-ink/84 bg-paper p-[clamp(0.4375rem,2.4vw,0.625rem)] pb-3 text-ink shadow-[1.5px_2px_0_0_rgb(20_20_20/86%)] tablet:rounded-2xl tablet:border-[1.3px] tablet:px-4.5 tablet:py-3.75 dark:border-line dark:bg-raised dark:text-ivory"
            >
              <h4 className="flex items-center gap-[clamp(0.25rem,1.6vw,0.4375rem)] font-heading text-[clamp(0.75rem,3.6vw,0.9375rem)] font-bold tracking-[-0.02em] tablet:gap-3 tablet:text-lg xl:text-[21px]">
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-[clamp(1.25rem,6vw,1.5625rem)] shrink-0 place-items-center rounded-lg border border-ink text-ink tablet:size-9 tablet:rounded-[10px]",
                    iconClassName,
                  )}
                >
                  <Icon className="size-[64%] tablet:size-5.5" />
                </span>
                {title}
              </h4>
              <p className="mt-1.5 text-[13px] leading-[1.25] tracking-[-0.01em] text-copy tablet:mt-2.5 tablet:min-h-[2lh] tablet:text-base tablet:leading-[1.3] xl:text-[17px]">
                <span className="tablet:hidden">{contribution.shortDescription}</span>
                <span className="max-tablet:hidden">{contribution.description}</span>
              </p>
            </li>
          ))}
        </ul>

        <TechnologyStrip items={project.technologies} className="mt-3.5 tablet:mt-4.5" />

        <ProjectLink
          project={project}
          className="mt-3.5 h-12 gap-2.5 text-sm has-[>svg]:px-5.5 tablet:mt-4.75 lg:h-13.5 lg:text-[17px] lg:has-[>svg]:px-9"
        />
      </div>

      {/* The same destination as Visit site, so the keyboard doesn't stop at it twice. The carousel
          cancels the click that ends a drag. */}
      <a
        href={project.url}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        draggable={false}
        aria-label={`Visit site of ${name} (opens in a new tab)`}
        className="relative block cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] outline-none motion-safe:hover:-translate-y-1 motion-reduce:transition-none max-lg:order-1"
      >
        <ProjectPoster project={project} layout="slide" />
        <span
          aria-hidden="true"
          className={cn(
            "absolute -top-2 left-[35%] h-7.5 w-[29%] origin-top-left -rotate-5 opacity-86 max-lg:hidden",
            project.accentClassName,
          )}
        />
      </a>
    </article>
  );
}
