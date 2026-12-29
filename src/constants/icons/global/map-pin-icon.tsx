import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function MapPinIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 16 16" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.333 6.667C13.333 10.667 8 14.667 8 14.667C8 14.667 2.667 10.667 2.667 6.667C2.667 5.252 3.229 3.896 4.229 2.895C5.229 1.895 6.586 1.333 8 1.333C9.415 1.333 10.771 1.895 11.771 2.895C12.772 3.896 13.333 5.252 13.333 6.667ZM10 6.667C10 7.771 9.105 8.667 8 8.667C6.895 8.667 6 7.771 6 6.667C6 5.562 6.895 4.667 8 4.667C9.105 4.667 10 5.562 10 6.667Z"
      />
    </IconBase>
  );
}
