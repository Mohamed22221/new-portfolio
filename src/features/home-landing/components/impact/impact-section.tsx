import { Section } from "@/components/layout/section";
import { Container } from "@/components/providers/container";
import { CodeEditorIcon, CursorIcon } from "@/constants/icons/global";
import { impactMetrics } from "@/features/home-landing/components/impact/impact-content";
import { ImpactList } from "@/features/home-landing/components/impact/impact-list";
import { ImpactMetricCard } from "@/features/home-landing/components/impact/impact-metric-card";

export function ImpactSection() {
  return (
    <Section id="impact" surface="midnight" aria-labelledby="impact-title">
      <Container>
        <header className="flex items-center justify-between lg:h-15 lg:justify-start">
          <h2
            id="impact-title"
            className="font-heading text-[clamp(1.625rem,8.14vw,2.1875rem)] leading-[1.2] font-bold tracking-[-0.04em] whitespace-nowrap tablet:text-5xl lg:text-[4rem]"
          >
            Impact in Numbers
          </h2>
          <span aria-hidden="true" className="mr-1.5 rotate-11 lg:mr-0 lg:ml-20">
            <CodeEditorIcon className="size-11.25 [--float-duration:1.46s] motion-safe:animate-float tablet:size-16 lg:size-20.5" />
          </span>
          <span
            aria-hidden="true"
            className="mr-3.5 ml-auto flex items-center gap-4 text-ink max-lg:hidden"
          >
            <span className="rotate-8">
              <span className="grid h-13 w-20 place-items-center rounded-[14px] border-2 border-ink bg-[#c4f1dd] font-heading text-3xl leading-none font-bold tracking-widest [--float-duration:1.72s] motion-safe:animate-float">
                {"{}"}
              </span>
            </span>
            <span className="-rotate-9">
              <CursorIcon className="size-16.5 origin-top-left motion-safe:animate-press" />
            </span>
          </span>
        </header>

        <ImpactList>
          {impactMetrics.map((metric) => (
            <ImpactMetricCard key={metric.label} {...metric} />
          ))}
        </ImpactList>
      </Container>
    </Section>
  );
}
