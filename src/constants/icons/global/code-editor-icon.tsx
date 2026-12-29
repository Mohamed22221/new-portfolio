import { IconBase } from "@/constants/icons/icon-base";
import type { MultiColorIconProps } from "@/constants/icons/types";

/** The tilted code window. In monochrome the lines follow the text color over the page background. */
export function CodeEditorIcon({
  monochrome,
  primaryClassName = monochrome ? "fill-background" : "fill-paper",
  secondaryClassName = monochrome ? "fill-background" : "fill-[#badbf5]",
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
        <path
          className={secondaryClassName}
          d="M88.875 23.625H25.875C21.5258 23.625 18 27.1508 18 31.5V78.75C18 83.0992 21.5258 86.625 25.875 86.625H88.875C93.2242 86.625 96.75 83.0992 96.75 78.75V31.5C96.75 27.1508 93.2242 23.625 88.875 23.625Z"
        />
        <path
          className={primaryClassName}
          d="M83.25 18H20.25C15.9008 18 12.375 21.5258 12.375 25.875V73.125C12.375 77.4742 15.9008 81 20.25 81H83.25C87.5992 81 91.125 77.4742 91.125 73.125V25.875C91.125 21.5258 87.5992 18 83.25 18Z"
        />
        <path d="M12.375 33.75H91.125" />
        <path d="M22.5 25.875C22.5 26.4963 21.9963 27 21.375 27C20.7537 27 20.25 26.4963 20.25 25.875C20.25 25.2537 20.7537 24.75 21.375 24.75C21.9963 24.75 22.5 25.2537 22.5 25.875Z" />
        <path d="M29.25 25.875C29.25 26.4963 28.7463 27 28.125 27C27.5037 27 27 26.4963 27 25.875C27 25.2537 27.5037 24.75 28.125 24.75C28.7463 24.75 29.25 25.2537 29.25 25.875Z" />
        <path d="M36 25.875C36 26.4963 35.4963 27 34.875 27C34.2537 27 33.75 26.4963 33.75 25.875C33.75 25.2537 34.2537 24.75 34.875 24.75C35.4963 24.75 36 25.2537 36 25.875Z" />
        <path
          strokeWidth="3.375"
          d="M39.375 47.25L28.125 57.375L39.375 66.375M61.875 47.25L73.125 57.375L61.875 66.375M55.125 42.75L46.125 72"
        />
        <path d="M94.5 13.5L99 7.875M96.75 21.375L104.625 20.25" />
      </g>
    </IconBase>
  );
}
