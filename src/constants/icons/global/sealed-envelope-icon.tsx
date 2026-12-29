import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function SealedEnvelopeIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 36 36" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 7L31 7C32.3807 7 33.5 8.1193 33.5 9.5L33.5 26.5C33.5 27.8807 32.3807 29 31 29L5 29C3.6193 29 2.5 27.8807 2.5 26.5L2.5 9.5C2.5 8.1193 3.6193 7 5 7Z"
      />
      <path
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 8.5L16 19C16.55 19.492 17.2621 19.7639 18 19.7639C18.7379 19.7639 19.45 19.492 20 19L32 8.5M4 27.5L14 17.5M32 27.5L22 17.5"
      />
    </IconBase>
  );
}
