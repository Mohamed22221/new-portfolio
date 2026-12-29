import { IconBase } from "@/constants/icons/icon-base";
import type { MultiColorIconProps } from "@/constants/icons/types";

/** The Selected projects artwork. In monochrome the lines follow the text color over the page background. */
export function BrowserWindowIcon({
  monochrome,
  primaryClassName = monochrome ? "fill-background" : "fill-paper",
  secondaryClassName = monochrome ? "fill-background" : "fill-[#ddf1ff]",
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
          className={primaryClassName}
          d="M88.875 22.5H19.125C14.7758 22.5 11.25 26.0258 11.25 30.375V78.75C11.25 83.0992 14.7758 86.625 19.125 86.625H88.875C93.2242 86.625 96.75 83.0992 96.75 78.75V30.375C96.75 26.0258 93.2242 22.5 88.875 22.5Z"
        />
        <path d="M11.25 37.125H96.75" />
        <path d="M22.5 30.375C22.5 30.9963 21.9963 31.5 21.375 31.5C20.7537 31.5 20.25 30.9963 20.25 30.375C20.25 29.7537 20.7537 29.25 21.375 29.25C21.9963 29.25 22.5 29.7537 22.5 30.375Z" />
        <path d="M29.25 30.375C29.25 30.9963 28.7463 31.5 28.125 31.5C27.5037 31.5 27 30.9963 27 30.375C27 29.7537 27.5037 29.25 28.125 29.25C28.7463 29.25 29.25 29.7537 29.25 30.375Z" />
        <path d="M36 30.375C36 30.9963 35.4963 31.5 34.875 31.5C34.2537 31.5 33.75 30.9963 33.75 30.375C33.75 29.7537 34.2537 29.25 34.875 29.25C35.4963 29.25 36 29.7537 36 30.375Z" />
        <path className={secondaryClassName} d="M19.125 46.125H46.125V77.625H19.125V46.125Z" />
        <path d="M55.125 48.375H85.5M55.125 57.375H78.75M55.125 66.375H68.625" />
        <path
          className={monochrome ? "fill-background" : "fill-[#ffe7a0]"}
          d="M68.625 63L94.5 75.375L83.25 77.625L79.875 88.875L68.625 63Z"
        />
      </g>
    </IconBase>
  );
}
