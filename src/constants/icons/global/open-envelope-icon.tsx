import { IconBase } from "@/constants/icons/icon-base";
import type { MultiColorIconProps } from "@/constants/icons/types";

/** The Get in touch artwork. In monochrome the lines follow the text color over the page background. */
export function OpenEnvelopeIcon({
  monochrome,
  primaryClassName = monochrome ? "fill-background" : "fill-paper",
  secondaryClassName = monochrome ? "fill-background" : "fill-[#d6f4e9]",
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
        <path className={secondaryClassName} d="M13.5 45L54 13.5L94.5 45V87.75H13.5V45Z" />
        <path className={primaryClassName} d="M27 55.125V22.5H81V55.125L54 75.375L27 55.125Z" />
        <path d="M37.125 33.75H70.875M37.125 42.75H70.875M37.125 51.75H58.5" />
        <path
          className={primaryClassName}
          d="M13.5 45L54 72L94.5 45V85.5C94.5 88.5 93 90 90 90H18C15 90 13.5 88.5 13.5 85.5V45Z"
        />
        <path d="M16.875 85.5L43.875 65.25M64.125 65.25L91.125 85.5" />
      </g>
    </IconBase>
  );
}
