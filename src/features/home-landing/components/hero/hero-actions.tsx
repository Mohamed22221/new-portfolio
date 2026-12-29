import { HeroActionCard } from "@/features/home-landing/components/hero/hero-action-card";
import { heroActions } from "@/features/home-landing/components/hero/hero-content";

export function HeroActions() {
  return (
    <nav aria-labelledby="hero-shortcuts">
      <h2 id="hero-shortcuts" className="sr-only">
        Hero shortcuts
      </h2>
      <ul className="mx-auto grid gap-2.25 tablet:grid-cols-3 tablet:gap-4 lg:max-w-306 lg:gap-6 tablet-portrait:grid-cols-1 tablet-portrait:gap-[clamp(0.75rem,2dvh-0.5rem,1.5rem)]">
        {heroActions.map((action) => (
          <li key={action.href} className={action.hiddenOnPhones ? "max-tablet:hidden" : undefined}>
            <HeroActionCard {...action} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
