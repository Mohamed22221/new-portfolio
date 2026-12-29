import { Section } from "@/components/layout/section";
import { Container } from "@/components/providers/container";

export function AboutSection() {
  return (
    <Section id="about" surface="linen" className="min-h-dvh py-20">
      <Container>
        <h2 className="font-heading text-mobile-title md:text-section">About</h2>
      </Container>
    </Section>
  );
}
