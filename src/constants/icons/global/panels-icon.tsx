import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function PanelsIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 22 22" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="1.8333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5833 2.75L17.4167 2.75C18.4292 2.75 19.25 3.5708 19.25 4.5833L19.25 17.4167C19.25 18.4292 18.4292 19.25 17.4167 19.25L4.5833 19.25C3.5708 19.25 2.75 18.4292 2.75 17.4167L2.75 4.5833C2.75 3.5708 3.5708 2.75 4.5833 2.75Z"
      />
      <path
        stroke="currentColor"
        strokeWidth="1.8333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.75 8.25L19.25 8.25M8.25 19.25L8.25 8.25"
      />
    </IconBase>
  );
}
