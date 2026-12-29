import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function PlayIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 16 16" {...props}>
      <path
        fill="currentColor"
        d="M12.967 6.728C13.906 7.316 13.906 8.684 12.967 9.272L8.295 12.193C7.296 12.818 6 12.1 6 10.922V5.078C6 3.9 7.296 3.182 8.295 3.807L12.967 6.728Z"
      />
    </IconBase>
  );
}
