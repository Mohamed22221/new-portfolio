import { Section } from "@/components/layout/section";
import { Container } from "@/components/providers/container";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <Section id="home" surface="linen" className="min-h-dvh py-20">
      <Container>
        <h1 className="font-heading text-mobile-title md:text-section">{siteConfig.name}</h1>
      </Container>
    </Section>
  );
}
