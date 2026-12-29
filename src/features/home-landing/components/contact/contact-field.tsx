import type { ReactNode } from "react";

import { Label } from "@/components/ui/label";

/** Shared look of the form's inputs. */
export const fieldClassName =
  "rounded-[10px] border-[1.4px] border-ink bg-paper px-3.75 text-[calc(1rem/var(--zoom))] text-ink shadow-none placeholder:text-[#6b6b6b] aria-invalid:border-destructive max-tablet:placeholder:text-[13px] md:text-[calc(1rem/var(--zoom))] lg:text-base dark:border-line dark:bg-background dark:text-ivory dark:placeholder:text-copy";

interface ContactFieldProps {
  /** The id of its input. The error gets the same id with `-error` added. */
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}

export function ContactField({ id, label, error, children }: ContactFieldProps) {
  return (
    <div>
      <Label htmlFor={id} className="mb-2 text-[13px] font-semibold uppercase">
        {label}
      </Label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 text-[13px] leading-tight font-medium text-destructive dark:text-rose-strong"
        >
          {error}
        </p>
      )}
    </div>
  );
}
