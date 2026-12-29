import { IconBase } from "@/constants/icons/icon-base";
import type { MultiColorIconProps } from "@/constants/icons/types";

/** The About me artwork. In monochrome the lines follow the text color over the page background. */
export function NotepadIcon({
  monochrome,
  primaryClassName = monochrome ? "fill-background" : "fill-paper",
  secondaryClassName = monochrome ? "fill-background" : "fill-[#ffe8a3]",
  ...props
}: MultiColorIconProps) {
  return (
    <IconBase viewBox="0 0 108 108" {...props}>
      <g
        className={monochrome ? "stroke-current" : "stroke-[#1b1b1c]"}
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path className={secondaryClassName} d="M29.25 16.875H81V90H29.25V16.875Z" />
        <path
          className={primaryClassName}
          d="M72 22.5H24.75C22.886 22.5 21.375 24.011 21.375 25.875V91.125C21.375 92.989 22.886 94.5 24.75 94.5H72C73.864 94.5 75.375 92.989 75.375 91.125V25.875C75.375 24.011 73.864 22.5 72 22.5Z"
        />
        <path d="M31.5 18V28.125M43.875 18V28.125M56.25 18V28.125M67.5 18V28.125M32.625 42.75H63M32.625 52.875H55.125M32.625 63H56.25M32.625 73.125H47.25" />
        <path
          className={monochrome ? "fill-background" : "fill-[#d6f2e9]"}
          d="M63 70.875L88.875 25.875L96.75 30.375L70.875 75.375L60.75 82.125L63 70.875Z"
        />
        <path d="M63 70.875L70.875 75.375M85.5 31.5L93.375 36" />
      </g>
    </IconBase>
  );
}
