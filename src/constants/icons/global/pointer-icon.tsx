import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function PointerIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 50 50" {...props}>
      <path
        fill="currentColor"
        d="M14.0627 11.4581L38.5418 23.4372L28.1252 26.0414L34.896 36.4581L29.1668 39.5831L22.9168 28.6456L16.6668 35.9372L14.0627 11.4581Z"
      />
    </IconBase>
  );
}
