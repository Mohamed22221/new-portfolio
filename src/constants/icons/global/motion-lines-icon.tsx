import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

/** Two short strokes that trail a floating label. */
export function MotionLinesIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 34 34" {...props}>
      <path
        stroke="currentColor"
        strokeWidth="1.0625"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5.6667 25.8542C10.3889 21.6042 12.8681 16.5278 13.1042 10.625M12.7501 28.6875C17.9445 24.2014 20.6598 18.7708 20.8959 12.3958"
      />
    </IconBase>
  );
}
