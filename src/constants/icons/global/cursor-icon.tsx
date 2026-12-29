import { IconBase } from "@/constants/icons/icon-base";
import type { MultiColorIconProps } from "@/constants/icons/types";

/** The clicking pointer. In monochrome the lines follow the text color over the page background. */
export function CursorIcon({
  monochrome,
  primaryClassName = monochrome ? "fill-background" : "fill-[#ffe8a3]",
  ...props
}: Omit<MultiColorIconProps, "secondaryClassName">) {
  return (
    <IconBase viewBox="0 0 108 108" {...props}>
      <g
        className={monochrome ? "stroke-current" : "stroke-[#1b1b1c]"}
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          className={primaryClassName}
          d="M30.3751 24.75L83.2501 50.625L60.7501 56.25L75.3751 78.75L63.0001 85.5L49.5001 61.875L36.0001 77.625L30.3751 24.75Z"
        />
        <path d="M20.25 13.5L13.5 6.75M11.25 32.625L2.25 34.875M41.625 13.5L46.125 3.375M15.75 46.125L9 52.875" />
        <path d="M82.1251 79.875C88.1251 82.125 91.5001 80.25 92.2501 74.25M84.3751 90C96.3751 90.75 102.375 85.5 102.375 74.25" />
      </g>
    </IconBase>
  );
}
