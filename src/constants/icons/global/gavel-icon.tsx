import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function GavelIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 22 22" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="1.8333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12.8331 11.9167L5.1505 19.5983C4.97 19.779 4.7556 19.9223 4.5196 20.02C4.2837 20.1178 4.0308 20.1682 3.7754 20.1682C3.2596 20.1683 2.7649 19.9635 2.4001 19.5988C2.0353 19.2341 1.8303 18.7395 1.8302 18.2237C1.8301 17.7078 2.0349 17.2131 2.3996 16.8483L10.0849 9.1658M14.6664 14.6667L20.1664 9.1667M19.7081 9.625L12.3748 2.2917M7.3331 7.3333L12.8331 1.8333M7.7914 6.875L15.1248 14.2083"
      />
    </IconBase>
  );
}
