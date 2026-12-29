import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function SlidesViewIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 16 16" fill="currentColor" {...props}>
      <rect width="12" height="16" rx="1.5" />
      <rect x="14" y="1" width="2" height="14" rx="1" />
    </IconBase>
  );
}
