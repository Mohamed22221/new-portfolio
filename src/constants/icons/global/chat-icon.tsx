import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function ChatIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 108 77" {...props}>
      <rect width="108" height="63.5294" rx="22.2353" fill="white" />
      <rect
        x="14.2942"
        y="49.2354"
        width="19.0588"
        height="19.0588"
        transform="rotate(45 14.2942 49.2354)"
        fill="white"
      />
      <g fill="#FFE8A3" stroke="#1D1D1D" strokeWidth="1.58824">
        {["23.0295", "48.4411", "73.853"].map((x) => (
          <rect key={x} x={x} y="26.2059" width="11.1176" height="11.1176" rx="5.55882" />
        ))}
      </g>
    </IconBase>
  );
}
