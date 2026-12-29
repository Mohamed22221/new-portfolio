import { preload } from "react-dom";

import { Section } from "@/components/layout/section";
import { Container } from "@/components/providers/container";
import { HeroActions } from "@/features/home-landing/components/hero/hero-actions";
import { HeroDecorations } from "@/features/home-landing/components/hero/hero-decorations";
import { HeroIntro } from "@/features/home-landing/components/hero/hero-intro";
import { HeroSkillsMarquee } from "@/features/home-landing/components/hero/hero-skills-marquee";

/**
 * Server-rendered, with motion in CSS only. The top padding clears the fixed top bar.
 * The skills band closes the section, so there is no space below it.
 */
export function HeroSection() {
  // The paper texture covers the first screen, so it is the largest paint. The browser would only
  // find it after the styles, because it is a CSS background.
  preload("/images/textures/crumpled-paper.avif", {
    as: "image",
    type: "image/avif",
    fetchPriority: "high",
  });

  return (
    <Section id="home" surface="linen" isFullSize className="pt-17.5 pb-0 lg:pt-23.5 lg:pb-0">
      <Container className="pt-18.75 pb-section tablet:pt-24 lg:py-[clamp(1.5rem,9dvh,5rem)] tablet-portrait:pt-24">
        <div className="mx-auto w-full max-w-95.5 sm:max-w-136 tablet:max-w-none">
          <div className="relative pb-14.75 tablet:pb-[clamp(3.25rem,8.5dvh,5.5rem)] lg:pb-[clamp(3rem,8.1dvh,4.625rem)] tablet-portrait:pb-[clamp(4.5rem,8dvh,7rem)]">
            <HeroDecorations />
            <HeroIntro />
          </div>
          <HeroActions />
        </div>
      </Container>
      <HeroSkillsMarquee />
    </Section>
  );
}
