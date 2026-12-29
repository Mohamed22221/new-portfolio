import { AboutSection } from "@/features/home-landing/components/about/about-section";
import { ContactSection } from "@/features/home-landing/components/contact/contact-section";
import { HeroSection } from "@/features/home-landing/components/hero/hero-section";
import { ImpactSection } from "@/features/home-landing/components/impact/impact-section";
import { ProjectsSection } from "@/features/home-landing/components/projects/projects-section";
import { SkillsSection } from "@/features/home-landing/components/skills/skills-section";

/** The landing page, with its sections in the design's order. */
export function HomeLanding() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ImpactSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}
