import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { Reel, type ReelItem } from "@/components/ui/reel";
import { MotionLinesIcon } from "@/constants/icons/global";
import {
  ExpressIcon,
  JavascriptIcon,
  NextJsIcon,
  NodeJsIcon,
  ReactIcon,
  TypescriptIcon,
} from "@/constants/icons/skills";
import { cn } from "@/lib/utils/cn";

/** Its padding, height, and strokes follow the font size, so one text utility resizes it. */
const stickerVariants = cva(
  "relative inline-flex h-[2.94em] items-center justify-center rounded-full border-[1.2px] border-ink px-[1.4em] text-[17px] leading-[1.3] font-medium tracking-[-0.01em] whitespace-pre text-ink",
  {
    variants: {
      tone: { sky: "bg-sky", mint: "bg-mint", butter: "bg-butter" },
    },
    defaultVariants: { tone: "sky" },
  },
);

type StickerProps = ComponentProps<"span"> & VariantProps<typeof stickerVariants>;

/** A pastel label with two motion strokes beside it. */
export function Sticker({ className, tone, children, ...props }: StickerProps) {
  return (
    <span className={cn(stickerVariants({ tone }), className)} {...props}>
      {children}
      <MotionLinesIcon className="absolute top-[0.75em] left-full -ml-[0.3em] size-[2em]" />
    </span>
  );
}

const fieldItems: readonly ReelItem[] = [
  { label: "Web Development" },
  { label: "Frontend" },
  { label: "Full-Stack" },
  { label: "Real-time Apps" },
];

const skillItems: readonly ReelItem[] = [
  { label: "React", icon: ReactIcon },
  { label: "Next.js", icon: NextJsIcon },
  { label: "TypeScript", icon: TypescriptIcon },
  { label: "JavaScript", icon: JavascriptIcon },
  { label: "Node.js", icon: NodeJsIcon },
  { label: "Express", icon: ExpressIcon },
];

type NamedStickerProps = Omit<StickerProps, "children">;

export function WebDevelopmentSticker(props: NamedStickerProps) {
  return (
    <Sticker tone="sky" {...props}>
      <Reel
        accessibleLabel="Web Development"
        items={fieldItems}
        className="motion-safe:animate-word-reel"
      />
    </Sticker>
  );
}

export function SkillsSticker(props: NamedStickerProps) {
  return (
    <Sticker tone="mint" {...props}>
      <Reel
        accessibleLabel={skillItems.map(({ label }) => label).join(", ")}
        items={skillItems}
        className="motion-safe:animate-skill-reel"
      />
    </Sticker>
  );
}
