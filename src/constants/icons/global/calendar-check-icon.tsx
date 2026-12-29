import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function CalendarCheckIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 22 22" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="1.8333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.3333 1.8337L7.3333 4.5837M14.6667 1.8337L14.6667 4.5837"
      />
      <path
        stroke="currentColor"
        strokeWidth="1.8333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5833 2.7503L17.4167 2.7503C18.4292 2.7503 19.25 3.5711 19.25 4.5837L19.25 17.417C19.25 18.4295 18.4292 19.2503 17.4167 19.2503L4.5833 19.2503C3.5708 19.2503 2.75 18.4295 2.75 17.417L2.75 4.5837C2.75 3.5711 3.5708 2.7503 4.5833 2.7503Z"
      />
      <path
        stroke="currentColor"
        strokeWidth="1.8333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.75 8.2503L19.25 8.2503M8.25 13.7503L10.0833 15.5837L13.75 11.917"
      />
    </IconBase>
  );
}
