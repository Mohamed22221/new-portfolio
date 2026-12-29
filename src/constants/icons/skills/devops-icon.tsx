import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function DevopsIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 31 31" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="2.5833"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.75 20.6667C14.2083 20.6667 16.7917 10.3333 23.25 10.3333C24.6203 10.3333 25.9344 10.8777 26.9034 11.8466C27.8723 12.8156 28.4167 14.1297 28.4167 15.5C28.4167 16.8703 27.8723 18.1844 26.9034 19.1534C25.9344 20.1223 24.6203 20.6667 23.25 20.6667C16.7917 20.6667 14.2083 10.3333 7.75 10.3333C6.3797 10.3333 5.0656 10.8777 4.0966 11.8466C3.1277 12.8156 2.5833 14.1297 2.5833 15.5C2.5833 16.8703 3.1277 18.1844 4.0966 19.1534C5.0656 20.1223 6.3797 20.6667 7.75 20.6667Z"
      />
    </IconBase>
  );
}
