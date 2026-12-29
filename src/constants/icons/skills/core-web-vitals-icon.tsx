import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function CoreWebVitalsIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="m12 14l4-4M3.34 19a10 10 0 1 1 17.32 0"
      />
    </IconBase>
  );
}
