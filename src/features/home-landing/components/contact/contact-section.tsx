import { Section } from "@/components/layout/section";
import { Container } from "@/components/providers/container";
import { contactIntro } from "@/features/home-landing/components/contact/contact-content";
import { ContactEnvelope } from "@/features/home-landing/components/contact/contact-envelope";
import { ContactForm } from "@/features/home-landing/components/contact/contact-form";
import { ContactLinks } from "@/features/home-landing/components/contact/contact-links";

export function ContactSection() {
  return (
    <Section
      id="contact"
      surface="linen"
      aria-labelledby="contact-title"
      // Room for the seal on the edge of the footer
      className="pb-16 lg:pb-22"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-[minmax(0,690fr)_minmax(0,640fr)] lg:gap-x-[clamp(2.5rem,3.4vw,5rem)]">
        <div className="max-lg:text-center">
          <h2
            id="contact-title"
            className="font-heading text-[clamp(1.3125rem,6.4vw,1.625rem)] leading-[1.2] font-bold tracking-[-0.03em] tablet:text-4xl lg:text-title"
          >
            {contactIntro.title}
          </h2>
          <p className="mt-1.5 text-base text-copy tablet:text-lg lg:text-[clamp(1rem,1.3vw,1.1875rem)]">
            {contactIntro.description}
          </p>
        </div>

        <ContactEnvelope className="mx-auto mt-6 w-full max-w-88 tablet:max-w-110 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:max-w-[clamp(34.375rem,31.7vw,47.5rem)] lg:self-center" />

        <div className="relative mt-9 mr-1 rounded-[17px] border-2 border-ink bg-ivory p-4 pt-6 text-ink shadow-offset-sm tablet:p-6.5 lg:mt-7.5 lg:rounded-[21px] lg:pb-5.5 dark:border-line dark:bg-popover dark:text-ivory">
          <span
            aria-hidden="true"
            className="absolute -top-3 left-7 h-5 w-17 -rotate-6 bg-[#ffdd73]/83 tablet:-top-3.5 tablet:left-13.5 tablet:h-6.5 tablet:w-27.5"
          />
          <span
            aria-hidden="true"
            className="absolute -top-3 right-6 h-5 w-17 rotate-5 bg-[#bfdfff]/88 tablet:-top-3.5 tablet:right-13.5 tablet:h-6.5 tablet:w-27.5"
          />
          <ContactForm />
        </div>

        <ContactLinks className="mt-7 mr-0.5 lg:mt-5" />
      </Container>
    </Section>
  );
}
