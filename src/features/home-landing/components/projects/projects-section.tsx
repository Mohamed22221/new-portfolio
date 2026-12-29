import { Section } from "@/components/layout/section";
import { Container } from "@/components/providers/container";

export function ProjectsSection() {
  return (
    <Section id="projects" surface="linen" className="min-h-dvh py-20">
      <Container>
        <h2 className="font-heading text-mobile-title md:text-section">Projects</h2>
      </Container>
    </Section>
  );
}
