"use client";

import { useId, useRef } from "react";

import { siteConfig } from "@/config/site";
import { MailIcon } from "@/constants/icons/social";
import { openTo } from "@/features/home-landing/components/contact/contact-content";
import { useEntrance } from "@/hooks/use-entrance";
import { cn } from "@/lib/utils/cn";

/**
 * An envelope with a letter that slides out of it on the first view, and a little further under a
 * mouse. One SVG draws all of it, so its text scales with the picture.
 */
export function ContactEnvelope({ className }: { className?: string }) {
  const figure = useRef<HTMLDivElement>(null);
  const clipId = useId();
  useEntrance(figure);

  return (
    <div
      ref={figure}
      className={cn("group/envelope data-[entrance=waiting]:[--enter-play:paused]", className)}
    >
      <svg
        viewBox="22 62 566 512"
        role="img"
        aria-label={`A letter in an envelope. Open to work: ${openTo.join(", ").toLowerCase()}.`}
        className="h-auto w-full overflow-visible text-ink"
      >
        <g stroke="currentColor" strokeWidth="4" strokeLinejoin="round">
          <path
            transform="translate(29 89)"
            className="fill-[#eec866]"
            d="M0 175L251 7C264.3333 -2.3333 277.6667 -2.3333 291 7L542 175L0 175Z"
          />
          <rect x="36" y="270" width="546" height="303" rx="19" fill="currentColor" stroke="none" />
          <rect x="29" y="263" width="542" height="299" rx="17" className="fill-[#ffe8a3]" />
        </g>

        <clipPath id={clipId}>
          <path d="M0 0H600V545H0Z" />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
          <g className="motion-safe:group-data-entrance/envelope:animate-letter">
            <g className="transition-transform duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/envelope:-translate-y-3.5 motion-reduce:transition-none">
              <g transform="translate(65 93) rotate(-3)" className="font-heading font-bold">
                <rect
                  width="454"
                  height="406"
                  rx="15"
                  className="fill-paper"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <rect
                  x="25"
                  y="25"
                  width="189"
                  height="34"
                  rx="17"
                  className="fill-[#ffd740]"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <g fill="currentColor">
                  <text x="119.5" y="47.5" textAnchor="middle" className="text-[15px]">
                    OPEN TO WORK
                  </text>
                  <text x="25" y="112" className="text-[39px] tracking-[-0.04em]">
                    Let’s work together.
                  </text>
                </g>
                {openTo.map((option, index) => (
                  <g key={option} transform={`translate(25 ${140 + index * 48})`}>
                    <rect width="35" height="29" rx="6" fill="currentColor" />
                    <text x="17.5" y="19.5" textAnchor="middle" className="fill-paper text-[14px]">
                      {`0${index + 1}`}
                    </text>
                    <text
                      x="50"
                      y="22.5"
                      fill="currentColor"
                      className="font-sans text-[23px] font-semibold tracking-[-0.03em]"
                    >
                      {option}
                    </text>
                  </g>
                ))}
                <g transform="translate(331 231) rotate(11 50.5 50.5)">
                  <circle
                    cx="50.5"
                    cy="50.5"
                    r="48.5"
                    className="fill-[#3654f6]"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <circle
                    cx="50.5"
                    cy="50.5"
                    r="42"
                    fill="none"
                    className="stroke-paper"
                    strokeWidth="2.5"
                    strokeDasharray="6 5"
                  />
                  <MailIcon x="30" y="30" width="41" height="41" className="text-paper" />
                </g>
              </g>
            </g>
          </g>
        </g>

        <path
          transform="translate(29 339)"
          className="fill-[#ffe8a3]"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinejoin="round"
          d="M0 0L271 92L542 0L542 206C542 217.3333 536.3333 223 525 223L17 223C5.6667 223 0 217.3333 0 206L0 0Z"
        />
        <g fill="currentColor">
          <text x="54" y="505" className="font-heading text-[17px] font-bold whitespace-pre">
            {`TO   /   ${siteConfig.name.toUpperCase()}`}
          </text>
          <text x="54" y="529" className="text-[14px] font-semibold tracking-[-0.01em]">
            {siteConfig.role.toUpperCase()}
          </text>
        </g>
      </svg>
    </div>
  );
}
