import { Section } from "@/components/layout/section";
import { Container } from "@/components/providers/container";

export function ImpactSection() {
  return (
    <Section id="impact" surface="midnight" className="min-h-dvh py-20">
      <Container>
        <h2 className="font-heading text-mobile-title md:text-section">Impact in Numbers</h2>
      </Container>
    </Section>
  );
}
