import { cn } from "@/lib/utils/cn";

interface StoryWaveformProps {
  /** Bar heights from Figma, in pixels. */
  bars: readonly number[];
  height: number;
  barWidth: number;
  /** Distance from the start of one bar to the start of the next. */
  step: number;
  /** Bars come in groups of this many, with 3px of extra space between groups. */
  groupSize: number;
  /** Played share of the recording, from 0 to 1. */
  progress: number;
  className?: string;
}

/** The bars of the recording. Played bars turn solid. */
export function StoryWaveform({
  bars,
  height,
  barWidth,
  step,
  groupSize,
  progress,
  className,
}: StoryWaveformProps) {
  const getX = (index: number) => index * step + Math.floor(index / groupSize) * 3;
  const width = getX(bars.length - 1) + barWidth;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      aria-hidden="true"
      className={cn("h-auto max-w-full fill-brand-blue", className)}
    >
      {bars.map((barHeight, index) => (
        <rect
          key={index}
          x={getX(index)}
          y={(height - barHeight) / 2}
          width={barWidth}
          height={barHeight}
          rx={barWidth / 2}
          className={cn(index >= progress * bars.length && "opacity-48")}
        />
      ))}
    </svg>
  );
}
