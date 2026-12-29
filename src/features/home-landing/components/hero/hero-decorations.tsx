import { SkillsSticker, WebDevelopmentSticker } from "@/components/ui/sticker";
import { CodeEditorIcon, CursorIcon } from "@/constants/icons/global";

/**
 * Artwork around the introduction, placed against the nearest positioned ancestor. The outer
 * wrappers hold each position and angle, and only the artwork inside them moves.
 */
export function HeroDecorations() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute -top-6.75 left-4.5 origin-top-left -rotate-12 tablet:-top-[clamp(0.5rem,3.5dvh,2.25rem)] tablet:left-2 lg:top-22 lg:-left-4 min-[88rem]:top-26 min-[88rem]:-left-6 2xl:-left-10.5 tablet-portrait:-top-8 tablet-portrait:left-2">
        <WebDevelopmentSticker className="h-8.25 w-33.25 px-0 text-xs motion-safe:animate-float tablet:max-lg:h-10.5 tablet:max-lg:w-42 tablet:max-lg:text-[15px] min-[88rem]:h-12.5 min-[88rem]:w-48.5 min-[88rem]:text-[17px] tablet-portrait:h-12 tablet-portrait:w-46 tablet-portrait:text-base max-[88rem]:[&>svg]:ml-0" />
      </div>

      <div className="absolute -top-15.25 right-4 origin-top-left rotate-11 tablet:-top-[clamp(2.5rem,7.8dvh,5rem)] lg:top-2 lg:right-4 min-[88rem]:right-18.5 tablet-portrait:-top-[clamp(3.75rem,7.1dvh,5rem)]">
        <CodeEditorIcon className="size-15.5 [--float-duration:1.46s] [--float-travel:-7.3%] motion-safe:animate-float tablet:max-lg:size-20 min-[88rem]:size-24 tablet-portrait:size-20" />
      </div>

      <div className="absolute bottom-2 left-9.75 origin-top-left -rotate-9 lg:bottom-6 lg:left-6 min-[88rem]:left-18 tablet-portrait:bottom-3 tablet-portrait:left-8">
        <CursorIcon className="size-10.75 origin-top-left motion-safe:animate-press tablet:max-lg:size-15 min-[88rem]:size-22 tablet-portrait:size-16" />
      </div>

      <div className="absolute right-7.5 bottom-4.5 origin-top-left rotate-11 lg:bottom-11 min-[88rem]:right-14.75 tablet-portrait:bottom-5">
        <SkillsSticker className="h-8.25 w-22 px-0 text-xs [--float-duration:1.72s] motion-safe:animate-float tablet:max-lg:h-10.5 tablet:max-lg:w-28 tablet:max-lg:text-[15px] min-[88rem]:h-12.5 min-[88rem]:w-32.5 min-[88rem]:text-[17px] tablet-portrait:h-12 tablet-portrait:w-32 tablet-portrait:text-base max-[88rem]:[&>svg]:ml-0" />
      </div>
    </div>
  );
}
