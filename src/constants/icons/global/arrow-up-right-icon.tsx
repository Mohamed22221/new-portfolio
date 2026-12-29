import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 16 16" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="1.3333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.6667 4.6667L11.3333 4.6667L11.3333 11.3333M4.6667 11.3333L11.3333 4.6667"
      />
    </IconBase>
  );
}
