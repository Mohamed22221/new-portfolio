import { Section } from "@/components/layout/section";
import { Container } from "@/components/providers/container";
import { BrowserWindowIcon } from "@/constants/icons/global";
import { ProjectsBrowser } from "@/features/home-landing/components/projects/projects-browser";

export function ProjectsSection() {
  return (
    <Section id="projects" surface="linen" aria-labelledby="projects-title">
      <Container>
        <ProjectsBrowser
          title={
            <div className="flex items-center gap-3 lg:gap-12">
              <h2
                id="projects-title"
                className="font-heading text-[clamp(1.0625rem,5.2vw,1.5625rem)] leading-[1.25] font-bold tracking-[-0.03em] whitespace-nowrap tablet:text-5xl lg:text-[3.6875rem] lg:tracking-[-0.04em]"
              >
                Selected projects.
              </h2>
              <span aria-hidden="true" className="rotate-7 max-tablet:hidden">
                <BrowserWindowIcon className="size-14 [--float-duration:1.38s] motion-safe:animate-float lg:size-19.5" />
              </span>
            </div>
          }
        />
      </Container>
    </Section>
  );
}
