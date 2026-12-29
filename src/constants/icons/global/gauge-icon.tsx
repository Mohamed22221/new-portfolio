import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function GaugeIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 22 22" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="1.8333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11 12.8337L14.6667 9.1671M3.0617 17.4171C2.257 16.0236 1.8334 14.4428 1.8333 12.8337C1.8333 11.2246 2.2568 9.6438 3.0613 8.2502C3.8658 6.8566 5.023 5.6994 6.4166 4.8948C7.8101 4.0902 9.3909 3.6667 11 3.6667C12.6091 3.6667 14.1899 4.0902 15.5834 4.8948C16.977 5.6994 18.1342 6.8566 18.9387 8.2502C19.7432 9.6438 20.1667 11.2246 20.1667 12.8337C20.1666 14.4428 19.743 16.0236 18.9383 17.4171"
      />
    </IconBase>
  );
}
