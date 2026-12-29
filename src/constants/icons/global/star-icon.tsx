import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function StarIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 2L15.1 8.3L22.1 9.29L17.05 14.22L18.25 21.18L12 18L5.75 21.18L6.95 14.22L1.9 9.29L8.9 8.3L12 2Z"
      />
    </IconBase>
  );
}
