import { AboutSection } from "@/features/home-landing/components/about/about-section";
import { ContactSection } from "@/features/home-landing/components/contact/contact-section";
import { HeroSection } from "@/features/home-landing/components/hero/hero-section";
import { ImpactSection } from "@/features/home-landing/components/impact/impact-section";
import { ProjectsSection } from "@/features/home-landing/components/projects/projects-section";
import { SkillsSection } from "@/features/home-landing/components/skills/skills-section";

/** The landing page, with its sections in the design's order. */
export function HomeLanding() {
  return (
    // Room for the taller top bar on a phone whose notch reaches into the page
    <main className="pt-[env(safe-area-inset-top)] lg:pt-0">
      <HeroSection />
      <AboutSection />
      <ImpactSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}
