import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function CardsViewIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 16 16" fill="currentColor" {...props}>
      <rect width="7" height="7" rx="1" />
      <rect x="9" width="7" height="7" rx="1" />
      <rect y="9" width="7" height="7" rx="1" />
      <rect x="9" y="9" width="7" height="7" rx="1" />
    </IconBase>
  );
}
