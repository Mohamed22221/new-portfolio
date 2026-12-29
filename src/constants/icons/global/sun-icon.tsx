import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function SunIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 22 22" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="1.8333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.8958 11C14.8958 13.1516 13.1516 14.8958 11 14.8958C8.8484 14.8958 7.1042 13.1516 7.1042 11C7.1042 8.8484 8.8484 7.1042 11 7.1042C13.1516 7.1042 14.8958 8.8484 14.8958 11Z"
      />
      <path
        stroke="currentColor"
        strokeWidth="1.8333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11 1.8333L11 3.6667M11 18.3333L11 20.1667M1.8333 11L3.6667 11M18.3333 11L20.1667 11M4.4917 4.4917L5.8667 5.8667M16.1333 16.1333L17.5083 17.5083M4.4917 17.5083L5.8667 16.1333M16.1333 5.8667L17.5083 4.4917"
      />
    </IconBase>
  );
}
