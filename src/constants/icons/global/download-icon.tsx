import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function DownloadIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 20 20" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 3.5V13.5M14.167 9.333L10 13.5L5.833 9.333M3.3333 13.5V17.667H16.667V13.5"
      />
    </IconBase>
  );
}
