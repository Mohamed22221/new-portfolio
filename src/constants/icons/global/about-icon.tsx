import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function AboutIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 28 28" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="2.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.8333 9.33333C19.8333 12.555 17.2216 15.1667 14 15.1667C10.7783 15.1667 8.16663 12.555 8.16663 9.33333C8.16663 6.11167 10.7783 3.5 14 3.5C17.2216 3.5 19.8333 6.11167 19.8333 9.33333Z"
      />
      <path
        stroke="currentColor"
        strokeWidth="2.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M23.3333 24.5C23.3333 22.0247 22.35 19.6507 20.5996 17.9004C18.8493 16.15 16.4753 15.1667 14 15.1667C11.5246 15.1667 9.15064 16.15 7.4003 17.9004C5.64996 19.6507 4.66663 22.0247 4.66663 24.5"
      />
    </IconBase>
  );
}
