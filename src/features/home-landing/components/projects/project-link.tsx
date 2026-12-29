import { buttonVariants } from "@/components/ui/button";
import { ArrowUpRightIcon } from "@/constants/icons/global";
import type { Project } from "@/features/home-landing/components/projects/projects-content";
import { cn } from "@/lib/utils/cn";

interface ProjectLinkProps {
  project: Project;
  className?: string;
}

/** Opens the live project in a new tab. */
export function ProjectLink({ project, className }: ProjectLinkProps) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className={cn(
        buttonVariants({ variant: "ghost" }),
        "group/link rounded-full border-[1.4px] border-ink font-semibold tracking-[-0.01em] text-body-ink hover:text-ink dark:hover:text-ink",
        project.accentClassName,
        className,
      )}
    >
      Visit site
      <span className="sr-only"> of {project.name} (opens in a new tab)</span>
      <ArrowUpRightIcon className="size-[1.3em] transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none" />
    </a>
  );
}
