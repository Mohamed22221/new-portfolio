import { Fragment } from "react";

interface HeroFocusTextProps {
  children: string;
  /** Letters suit short lines. Words keep a paragraph light and easy for screen readers. */
  by?: "letter" | "word";
  /** Continues the count of the text before it, so both read as one sequence. */
  startStep?: number;
}

/**
 * Text that starts blurred and sharpens piece by piece in reading order. `--enter-delay` on
 * a parent sets when the first piece starts. To hide it at some widths use `sr-only`, not
 * `hidden`: Chrome keeps painting the blur on text that `hidden` has revealed.
 */
export function HeroFocusText({ children, by = "letter", startStep = 0 }: HeroFocusTextProps) {
  const separator = by === "word" ? " " : "";

  return (
    <span className={by === "letter" ? "whitespace-nowrap" : undefined}>
      {children.split(separator).map((piece, index) => (
        <Fragment key={index}>
          {index > 0 && separator}
          {piece === " " ? (
            piece
          ) : (
            <span
              className={`reveal-step-${startStep + index} inline-block motion-safe:animate-focus`}
            >
              {piece}
            </span>
          )}
        </Fragment>
      ))}
    </span>
  );
}
