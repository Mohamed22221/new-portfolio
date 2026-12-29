import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function ContactIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 28 28" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="2.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M25.6663 8.16669L15.1768 14.8482C14.8209 15.0549 14.4166 15.1638 14.0049 15.1638C13.5933 15.1638 13.189 15.0549 12.833 14.8482L2.33301 8.16669"
      />
      <path
        stroke="currentColor"
        strokeWidth="2.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.66659 4.66669H23.3333C24.6219 4.66669 25.6666 5.71136 25.6666 7.00002V21C25.6666 22.2887 24.6219 23.3334 23.3333 23.3334H4.66659C3.37792 23.3334 2.33325 22.2887 2.33325 21V7.00002C2.33325 5.71136 3.37792 4.66669 4.66659 4.66669Z"
      />
    </IconBase>
  );
}
