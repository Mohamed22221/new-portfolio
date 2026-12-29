import type { Metadata } from "next";

import { HomeLanding } from "@/features/home-landing";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HomeLanding />;
}
