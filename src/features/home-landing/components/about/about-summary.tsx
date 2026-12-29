import Image from "next/image";

import { buttonVariants } from "@/components/ui/button";
import { DownloadIcon } from "@/constants/icons/global";
import { aboutSummary } from "@/features/home-landing/components/about/about-content";
import { StoryPlayer } from "@/features/home-landing/components/about/story-player";
import { cn } from "@/lib/utils/cn";

export function AboutSummary() {
  const { eyebrow, heading, headingEnd, shortDescription, paragraphs, resume } = aboutSummary;

  return (
    <div className="max-w-151 tablet-portrait:max-w-none">
      <p className="mb-3.5 flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.08em] text-copy uppercase max-lg:hidden">
        <Image
          src="/images/hero/mohamed-hamdy.webp"
          alt=""
          width={41}
          height={41}
          quality={90}
          className="size-10.25 rounded-full border border-ink bg-sky object-cover"
        />
        {eyebrow}
      </p>
      <h3 className="font-heading text-[clamp(1.375rem,6.6vw,1.75rem)] leading-[1.2] font-bold tracking-[-0.04em] text-balance tablet:text-[clamp(2.125rem,4.75vw,2.75rem)] lg:text-[clamp(2.25rem,min(3.7vw,6.6dvh),3.75rem)] lg:leading-[1.1]">
        <span className="whitespace-nowrap">{heading}</span>{" "}
        <span className="max-tablet:sr-only">{headingEnd}</span>
      </h3>
      <p className="mt-2 text-[15px] leading-[1.4] tracking-[-0.01em] text-copy tablet:mt-3 tablet:text-lg lg:hidden">
        {shortDescription}
      </p>
      <div className="mt-4 space-y-3 text-[clamp(1rem,1.4vw,1.25rem)] leading-normal tracking-[-0.01em] text-copy max-lg:hidden">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {/* The recording and the CV share one pill. It grows with the room it has, not the screen. */}
      <div className="@container mt-4.5 lg:mt-[clamp(1rem,2.6dvh,1.5rem)]">
        <div className="flex h-13 items-center rounded-full border-[1.4px] border-ink bg-sky pl-1.75 @lg:h-14.5">
          <StoryPlayer className="flex-1 border-r border-[#254b78] pr-2 min-[22.5rem]:pr-3 @lg:pr-5" />
          <a
            href={resume.href}
            download={resume.fileName}
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "h-full gap-1.5 rounded-full pr-3 pl-2 text-[13px] font-semibold tracking-[-0.01em] text-body-ink hover:bg-transparent hover:text-ink min-[22.5rem]:gap-2 min-[22.5rem]:pr-4 min-[22.5rem]:pl-3 min-[22.5rem]:text-sm @lg:gap-2.5 @lg:pr-6 @lg:pl-5 @lg:text-lg dark:hover:bg-transparent",
            )}
          >
            <DownloadIcon className="size-4.5 text-[#254b78] @lg:size-5" />
            Download CV
          </a>
        </div>
      </div>
    </div>
  );
}
