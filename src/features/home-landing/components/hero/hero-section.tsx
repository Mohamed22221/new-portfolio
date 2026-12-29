import { Section } from "@/components/layout/section";
import { Container } from "@/components/providers/container";
import { HeroActions } from "@/features/home-landing/components/hero/hero-actions";
import { HeroDecorations } from "@/features/home-landing/components/hero/hero-decorations";
import { HeroIntro } from "@/features/home-landing/components/hero/hero-intro";
import { HeroSkillsMarquee } from "@/features/home-landing/components/hero/hero-skills-marquee";

/**
 * Server-rendered, with motion in CSS only. The top padding clears the fixed top bar, and the
 * bottom padding clears the mobile dock. Above 2200px the content no longer fills the viewport.
 */
export function HeroSection() {
  return (
    <Section
      id="home"
      surface="linen"
      className="flex min-h-dvh flex-col pt-17.5 pb-[calc(5.5rem+max(1rem,env(safe-area-inset-bottom)))] lg:pt-23.5 lg:pb-0 min-[137.5rem]:min-h-[70dvh]"
    >
      <Container className="flex flex-1 flex-col justify-center pt-18.75 pb-6.5 tablet:pt-[clamp(3rem,8.6dvh,6rem)] tablet:pb-[clamp(0.75rem,2dvh,1.625rem)] lg:py-[clamp(0.75rem,3.5dvh,2rem)] tablet-portrait:pt-[clamp(4.5rem,8dvh,8rem)]">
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
