import { SiteNavigation } from "@/components/layout/navigation/site-navigation";
import { homeNavItems } from "@/config/navigation";

export default function LandingLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteNavigation items={homeNavItems} />
      {children}
    </>
  );
}
