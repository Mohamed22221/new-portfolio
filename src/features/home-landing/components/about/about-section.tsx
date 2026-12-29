import { Section } from "@/components/layout/section";
import { Container } from "@/components/providers/container";
import { MapPinIcon, NotepadIcon } from "@/constants/icons/global";
import { aboutSummary, experiences } from "@/features/home-landing/components/about/about-content";
import { AboutExperience } from "@/features/home-landing/components/about/about-experience";
import { AboutSummary } from "@/features/home-landing/components/about/about-summary";

/**
 * The title and summary render on the server. Only the tabs and the deck of cards are client
 * components.
 */
export function AboutSection() {
  return (
    <Section
      id="about"
      surface="linen"
      aria-labelledby="about-title"
      // A turning card may pass the edge of a phone's screen.
      className="overflow-x-clip"
    >
      <Container>
        <AboutExperience
          experiences={experiences}
          stickerLabel={aboutSummary.location}
          title={
            <header className="flex items-center justify-between">
              <div className="flex items-center gap-3 xl:gap-2.5">
                <h2
                  id="about-title"
                  className="font-heading text-[clamp(1.25rem,5.75vw,1.5rem)] leading-[1.2] font-bold tracking-[-0.04em] whitespace-nowrap tablet:text-4xl lg:text-section"
                >
                  About me.
                </h2>
                <span aria-hidden="true" className="rotate-7">
                  <NotepadIcon className="size-9 [--float-duration:1.2s] motion-safe:animate-float tablet:size-13.5" />
                </span>
              </div>
              <p className="flex items-center gap-1 text-sm font-medium tracking-[-0.01em] text-copy tablet:text-lg lg:hidden">
                <MapPinIcon className="size-4 text-brand-blue tablet:size-5" />
                {aboutSummary.location}
              </p>
            </header>
          }
          summary={<AboutSummary />}
        />
      </Container>
    </Section>
  );
}
