import { Section } from "@/components/layout/section";
import { Container } from "@/components/providers/container";

export function SkillsSection() {
  return (
    <Section id="skills" surface="midnight" className="min-h-dvh py-20">
      <Container>
        <h2 className="font-heading text-mobile-title md:text-section">Behind the Interface</h2>
      </Container>
    </Section>
  );
}
