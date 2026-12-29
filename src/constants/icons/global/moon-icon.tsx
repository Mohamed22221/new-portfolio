import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function MoonIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 22 22" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="1.8333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.0667 12.9243C17.6867 13.2661 16.2419 13.2456 14.8722 12.8646C13.5026 12.4836 12.2546 11.7552 11.2493 10.75C10.2441 9.7447 9.5156 8.4967 9.1347 7.1271C8.7537 5.7574 8.7332 4.3126 9.075 2.9326C7.6564 3.284 6.3567 4.0059 5.3087 5.0245C4.2607 6.0431 3.5021 7.3218 3.1104 8.7298C2.7188 10.1378 2.7082 11.6246 3.0798 13.038C3.4513 14.4514 4.1917 15.7408 5.2251 16.7742C6.2585 17.8076 7.5478 18.5479 8.9613 18.9195C10.3747 19.2911 11.8615 19.2805 13.2695 18.8889C14.6775 18.4972 15.9562 17.7386 16.9747 16.6906C17.9933 15.6426 18.7153 14.3429 19.0667 12.9243Z"
      />
      <path
        stroke="currentColor"
        strokeWidth="1.5125"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.5833 2.75L15.5833 7.3333M13.2917 5.0417L17.875 5.0417"
      />
    </IconBase>
  );
}
