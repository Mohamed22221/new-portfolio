import Image from "next/image";

import type { Technology } from "@/constants/technologies";

interface TechnologyMarkProps {
  technology: Technology;
  className?: string;
}

/**
 * The full-color mark of a technology, always beside its name. These marks are files instead of
 * inline icons: together they weigh far more than the page, and each one appears several times.
 */
export function TechnologyMark({ technology, className }: TechnologyMarkProps) {
  // The Zustand bear is an illustration, which is 30 times smaller as a picture.
  const extension = technology === "zustand" ? "webp" : "svg";

  return (
    <Image
      src={`/images/skills/${technology}.${extension}`}
      alt=""
      width={41}
      height={41}
      unoptimized
      draggable={false}
      className={className}
    />
  );
}
