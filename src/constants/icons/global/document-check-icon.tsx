import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function DocumentCheckIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 22 22" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="1.8333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.6667 20.167L16.5 20.167C16.9862 20.167 17.4525 19.9738 17.7964 19.63C18.1402 19.2862 18.3333 18.8199 18.3333 18.3337L18.3333 6.417L13.75 1.8337L5.5 1.8337C5.0138 1.8337 4.5475 2.0268 4.2036 2.3706C3.8598 2.7144 3.6667 3.1808 3.6667 3.667L3.6667 7.3337"
      />
      <path
        stroke="currentColor"
        strokeWidth="1.8333"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12.8333 1.8337L12.8333 5.5003C12.8333 5.9866 13.0265 6.4529 13.3703 6.7967C13.7141 7.1405 14.1804 7.3337 14.6667 7.3337L18.3333 7.3337M2.75 13.7503L4.5833 15.5837L8.25 11.917"
      />
    </IconBase>
  );
}
