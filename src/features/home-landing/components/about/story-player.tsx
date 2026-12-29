"use client";

import { useEffect, useRef, useState } from "react";

import { PlayIcon } from "@/constants/icons/global";
import { aboutStory } from "@/features/home-landing/components/about/about-content";
import { StoryWaveform } from "@/features/home-landing/components/about/story-waveform";
import { cn } from "@/lib/utils/cn";

interface StoryPlayerProps {
  className?: string;
}

function formatTime(seconds: number) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

/** Plays the voice recording. Until `aboutStory.src` is set, pressing play says it is coming. */
export function StoryPlayer({ className }: StoryPlayerProps) {
  const { src, label, shortLabel, pendingLabel, shortPendingLabel, bars, shortBars } = aboutStory;
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState<number>(aboutStory.duration);
  const [isPending, setIsPending] = useState(false);

  useEffect(() => {
    if (!isPending) return;
    const timer = setTimeout(() => setIsPending(false), 2500);
    return () => clearTimeout(timer);
  }, [isPending]);

  function handlePress() {
    const audio = audioRef.current;
    if (!audio) {
      setIsPending(true);
    } else if (audio.paused) {
      // A failed start leaves the player paused, and the button can try again.
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }

  const progress = duration > 0 ? time / duration : 0;

  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex min-w-0 items-center gap-2 text-body-ink @lg:gap-3.5", className)}
    >
      <button
        type="button"
        aria-label={isPlaying ? "Pause my story" : "Play my story"}
        onClick={handlePress}
        className="relative grid size-8.5 shrink-0 cursor-pointer place-items-center rounded-full bg-[#254b78] text-paper transition-transform duration-200 outline-none after:absolute after:-inset-1.25 after:rounded-full hover:scale-106 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-95 motion-reduce:transition-none @lg:size-10"
      >
        {isPlaying ? (
          <span aria-hidden="true" className="flex gap-0.75">
            <span className="h-3 w-0.75 rounded-full bg-current" />
            <span className="h-3 w-0.75 rounded-full bg-current" />
          </span>
        ) : (
          <PlayIcon className="size-4" />
        )}
      </button>

      <div className="min-w-0 flex-1">
        <div className="mb-0.75 flex items-baseline justify-between gap-1.5 leading-tight whitespace-nowrap">
          <p aria-live="polite" className="text-xs font-semibold tracking-[-0.01em] @lg:text-sm">
            {isPending ? (
              <>
                <span className="min-[22.5rem]:hidden">{shortPendingLabel}</span>
                <span className="max-[22.5rem]:hidden">{pendingLabel}</span>
              </>
            ) : (
              <>
                <span className="@lg:hidden">{shortLabel}</span>
                <span className="hidden @lg:inline">{label}</span>
              </>
            )}
          </p>
          <p className="text-[11px] tabular-nums max-[22.5rem]:hidden lg:text-xs @lg:text-sm">
            {formatTime(time)}
            <span className="hidden @lg:inline"> / {formatTime(duration)}</span>
          </p>
        </div>
        <StoryWaveform
          bars={shortBars}
          height={12}
          barWidth={2.2}
          step={3.8}
          groupSize={6}
          progress={progress}
          className="@lg:hidden"
        />
        <StoryWaveform
          bars={bars}
          height={18}
          barWidth={2.8}
          step={4.5}
          groupSize={13}
          progress={progress}
          className="hidden @lg:block"
        />
      </div>

      {src && (
        <audio
          ref={audioRef}
          src={src}
          preload="none"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
          onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
          onEnded={() => setTime(0)}
        />
      )}
    </div>
  );
}
