import { useId } from "react";

import { Surface } from "@/components/layout/surface";
import { Container } from "@/components/providers/container";
import { buttonVariants } from "@/components/ui/button";
import { SectionLink } from "@/components/ui/section-link";
import { siteConfig } from "@/config/site";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChatIcon,
  PointerIcon,
  SayHelloIcon,
  SealedEnvelopeIcon,
} from "@/constants/icons/global";
import { cn } from "@/lib/utils/cn";

const footerLinks = [
  { label: "Projects", href: "/#projects" },
  { label: "About me", href: "/#about" },
  { label: "Back to top", href: "/#home", isTop: true },
] as const;

export function SiteFooter() {
  return (
    <footer id="footer" className="relative isolate pt-14 lg:pt-20">
      <Surface variant="linen-soft" />
      {/* The space at the bottom keeps the links clear of the mobile dock. */}
      <div className="relative isolate pt-20 pb-28 text-midnight-title lg:pt-18.5 lg:pb-16">
        <Surface variant="midnight" />
        <Container size="narrow" className="relative">
          <AvailabilitySeal />

          <div className="flex flex-col items-center text-center">
            <ChatIcon className="h-9 w-13 [--float-duration:1.6s] motion-safe:animate-float lg:h-12 lg:w-17" />
            <h2 className="mt-7 max-w-[11em] font-heading text-[clamp(1.5rem,8.8vw,2.3125rem)] leading-[1.18] font-bold tracking-[-0.04em] tablet:text-6xl lg:mt-9 lg:text-[clamp(3.5rem,5.4vw,4.875rem)] lg:leading-[1.09]">
              Let’s build something together.
            </h2>
            <p className="mt-5 text-base leading-[1.45] tracking-[-0.01em] text-balance text-midnight-copy lg:mt-7 lg:text-[21px]">
              Hiring a full-stack engineer or looking for a freelance partner?{" "}
              <br className="max-lg:hidden" />
              Tell me what you’re working on.
            </p>
            <div className="relative mt-8 lg:mt-10">
              <a
                href={siteConfig.links.email}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "group/link h-13.5 gap-3.5 rounded-xl bg-paper text-[17px] font-semibold text-ink hover:bg-butter hover:text-ink has-[>svg]:px-7.5 dark:hover:bg-butter dark:hover:text-ink",
                )}
              >
                Email me
                <ArrowUpRightIcon className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none" />
              </a>
              <span
                aria-hidden="true"
                className="absolute top-11 left-full -ml-6 flex flex-col text-[#ffe8a3] tablet:top-6 tablet:ml-3"
              >
                <span className="-rotate-9">
                  <PointerIcon className="size-12.5 origin-top-left motion-safe:animate-press" />
                </span>
                <SayHelloIcon className="-mt-1 ml-2 h-7 w-18 -rotate-8" />
              </span>
            </div>
          </div>

          <div className="mt-18 flex flex-col-reverse items-center justify-between gap-6 border-t border-paper/48 pt-6 lg:mt-20 lg:flex-row lg:pt-9">
            <p className="text-[15px] text-midnight-copy lg:text-[17px]">
              © 2026 {siteConfig.name}
            </p>
            <nav aria-label="Footer" className="max-lg:w-full">
              <ul className="flex items-center justify-between lg:gap-10">
                {footerLinks.map(({ label, href, ...link }) => (
                  <li key={href}>
                    <SectionLink
                      href={href}
                      className="flex min-h-11 items-center gap-1 rounded-md text-[15px] font-medium underline-offset-4 outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-butter lg:text-[17px]"
                    >
                      {label}
                      {"isTop" in link && <ArrowRightIcon className="size-4 -rotate-90" />}
                    </SectionLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Container>
      </div>
    </footer>
  );
}

/** A round seal on the edge of the dark panel. Its text turns slowly around the envelope. */
function AvailabilitySeal() {
  const pathId = useId();

  return (
    <a
      href={siteConfig.links.email}
      aria-label="I am available for work. Email me."
      className="absolute top-0 right-2 grid size-24 -translate-y-32 place-items-center overflow-hidden rounded-full border-[1.4px] border-ink bg-[#ffe8a3] text-ink transition-[scale] outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-butter motion-safe:hover:scale-106 md:right-8 lg:right-14 lg:size-36 lg:-translate-y-36.5"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 144 144"
        className="absolute inset-0 size-full rounded-full motion-safe:animate-orbit"
      >
        <path id={pathId} fill="none" d="M16 72A56 56 0 1 1 16 72.01" />
        <text fill="currentColor" className="text-[13.5px] font-semibold">
          <textPath href={`#${pathId}`} textLength="338" lengthAdjust="spacing">
            I AM AVAILABLE • FOR WORK •{" "}
          </textPath>
        </text>
      </svg>
      <SealedEnvelopeIcon className="size-6 lg:size-9" />
    </a>
  );
}
