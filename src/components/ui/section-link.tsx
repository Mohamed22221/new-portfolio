"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

interface SectionLinkProps extends Omit<ComponentProps<typeof Link>, "href" | "onClick"> {
  /** A section of a page, such as `/#about`. */
  href: string;
}

/**
 * A link to a section. Next.js does nothing when the address already ends in the same `#section`,
 * so someone who scrolled away couldn't go back to it. This scrolls there again.
 */
export function SectionLink({ href, ...props }: SectionLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (event.currentTarget.href !== window.location.href) return;

    const section = document.getElementById(event.currentTarget.hash.slice(1));
    if (!section) return;
    event.preventDefault();
    section.scrollIntoView();
  }

  return <Link href={href} onClick={handleClick} {...props} />;
}
