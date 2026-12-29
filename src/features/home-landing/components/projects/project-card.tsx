import { ProjectLink } from "@/features/home-landing/components/projects/project-link";
import { ProjectPoster } from "@/features/home-landing/components/projects/project-poster";
import type { Project } from "@/features/home-landing/components/projects/projects-content";
import { cn } from "@/lib/utils/cn";

interface ProjectCardProps {
  project: Project;
  number: string;
}

/** A project in the Cards view. Clicking anywhere on it opens the live site. */
export function ProjectCard({ project, number }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "relative isolate flex h-full flex-col rounded-[18px] border-[1.4px] border-border bg-card p-1.5 text-card-foreground tablet:rounded-[26px] tablet:p-2.5",
        "transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-safe:hover:-translate-y-1.5 motion-safe:hover:-rotate-1 motion-reduce:transition-none",
        project.glowClassName,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-1 rounded-[inherit] bg-project-glow dark:opacity-30"
      />
      <ProjectPoster project={project} layout="card" />
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1 left-[36%] h-6.25 w-[29%] origin-top-left -rotate-7 opacity-86 max-tablet:hidden",
          project.accentClassName,
        )}
      />

      <div className="flex grow flex-col px-1.5 pt-2.5 pb-1.5 tablet:px-3 tablet:pt-3 tablet:pb-1.5">
        <h3 className="font-heading text-[clamp(0.875rem,3.9vw,1rem)] leading-[1.35] font-bold tracking-[-0.02em] tablet:text-[1.625rem] lg:text-[clamp(1.125rem,1.8vw,1.625rem)] lg:tracking-[-0.04em]">
          {project.name}
        </h3>
        <p className="mt-1.5 mb-3 text-[13px] leading-[1.45] tracking-[-0.01em] text-copy tablet:mt-2.5 tablet:text-[17px] lg:text-[clamp(0.9375rem,1.18vw,1.0625rem)]">
          <span className="tablet:hidden">{project.shortSummary}</span>
          <span className="max-tablet:hidden">{project.summary}</span>
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-[#283f5d]/14 pt-1.5 tablet:pt-3 dark:border-line">
          <ProjectLink
            project={project}
            className="static h-11.5 gap-1.5 text-sm after:absolute after:inset-0 after:rounded-[inherit] has-[>svg]:px-3 tablet:h-12.5 tablet:gap-2.5 tablet:text-[17px] tablet:has-[>svg]:px-6 lg:text-[clamp(0.875rem,1.18vw,1.0625rem)] lg:has-[>svg]:px-[clamp(0.75rem,1.6vw,1.5rem)]"
          />
          <span
            aria-hidden="true"
            className="text-xs font-medium text-copy max-[22rem]:hidden tablet:text-base"
          >
            {number}
          </span>
        </div>
      </div>
    </article>
  );
}
