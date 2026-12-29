import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

/** The meridian has a `data-part`, so a parent can turn it. */
export function GlobeIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M22 12C22 17.523 17.523 22 12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12ZM2 12H22"
      />
      <path
        data-part="meridian"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.5 12C16.5 17.523 14.485 22 12 22C9.515 22 7.5 17.523 7.5 12C7.5 6.477 9.515 2 12 2C14.485 2 16.5 6.477 16.5 12Z"
      />
    </IconBase>
  );
}
