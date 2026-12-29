import { MobileDock } from "@/components/layout/navigation/mobile-dock";
import { TopBar } from "@/components/layout/navigation/top-bar";
import { homeNavItems, type NavItem } from "@/config/navigation";

interface SiteNavigationProps {
  /** The links of the current layout. The logo, social links, and theme toggle stay the same. */
  items?: readonly NavItem[];
}

/** Fixed navigation: a top bar everywhere, plus a link dock below the lg breakpoint. */
export function SiteNavigation({ items = homeNavItems }: SiteNavigationProps) {
  return (
    <>
      <TopBar items={items} />
      <MobileDock items={items} />
    </>
  );
}
