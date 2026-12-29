import { IconBase } from "@/constants/icons/icon-base";
import type { MultiColorIconProps } from "@/constants/icons/types";

/** MH mark: navy and blue in light, butter and ivory in dark. */
export function MonogramIcon({
  monochrome,
  primaryClassName = monochrome ? "fill-current" : "fill-brand-navy dark:fill-butter",
  secondaryClassName = monochrome ? "fill-current" : "fill-brand-blue dark:fill-ivory",
  ...props
}: MultiColorIconProps) {
  return (
    <IconBase viewBox="0 0 112 112" {...props}>
      <path
        className={primaryClassName}
        d="M7.56092 82.8334L17.0238 29.1667H31.0238L41.8705 53.6667L61.3571 29.1667H75.3571L71.86 49H88.1933L91.6905 29.1667H105.69L96.2276 82.8334H82.2276L85.9305 61.8334H69.5971L65.8943 82.8334H51.8943L57.0371 53.6667L37.7562 77L26.7038 53.6667L21.5609 82.8334H7.56092Z"
      />
      <path
        className={secondaryClassName}
        d="M15.1666 57.1667C-4.66672 71.1667 1.16661 93.3333 36.1666 89.8333C62.9999 87.5 97.9999 67.6667 107.333 44.3333C112 32.6667 108.5 24.5 99.1666 21C112 32.6667 97.9999 51.3333 81.6666 63C64.1666 75.8333 34.9999 85.1667 17.4999 81.6667C4.66661 79.3333 5.83328 68.8333 15.1666 57.1667Z"
      />
      <path
        className={secondaryClassName}
        d="M100.333 35C104.199 35 107.333 31.866 107.333 28C107.333 24.134 104.199 21 100.333 21C96.4673 21 93.3333 24.134 93.3333 28C93.3333 31.866 96.4673 35 100.333 35Z"
      />
    </IconBase>
  );
}
