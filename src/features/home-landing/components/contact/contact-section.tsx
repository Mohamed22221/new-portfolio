import { Section } from "@/components/layout/section";
import { Container } from "@/components/providers/container";

export function ContactSection() {
  return (
    <Section id="contact" surface="linen" className="min-h-dvh py-20">
      <Container>
        <h2 className="font-heading text-mobile-title md:text-section">Get in touch</h2>
      </Container>
    </Section>
  );
}
