import type { ComponentProps, ComponentType } from "react";

export interface IconProps extends Omit<ComponentProps<"svg">, "style"> {
  /** Width and height. Leave it out when sizing with Tailwind, such as `size-5 lg:size-6`. */
  size?: number | string;
  /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
  label?: string;
}

export interface MultiColorIconProps extends IconProps {
  /** Draws every path in `currentColor`, so a text color utility on the icon controls it. */
  monochrome?: boolean;
  /** Tailwind fill or stroke utilities that replace the colors of the main paths. */
  primaryClassName?: string;
  /** Tailwind fill or stroke utilities that replace the colors of the accent paths. */
  secondaryClassName?: string;
}

export type IconComponent = ComponentType<IconProps>;
