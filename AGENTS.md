<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Project rules

These rules apply to all work on this project.

## 1. Tailwind CSS only

- Use Tailwind CSS for all styling. Don't add another styling library.
- Don't use inline styles, CSS Modules, or custom CSS for components.
- The files in `src/styles/config` hold Tailwind configuration only: theme tokens, variants, keyframes, and base defaults. Never put component classes there.

## 2. TypeScript

- Use TypeScript for all application code.
- Use `.ts` for non-JSX files and `.tsx` for React components.

## 3. Feature-based folder structure

- Organize code by feature. Keep each feature's components, hooks, types, and utilities together in `src/features/<feature>/{components,hooks,types,utils}`.
- Put code used across multiple features in the shared folders: `src/components`, `src/hooks`, `src/lib`, `src/types`, `src/config`, and `src/constants`.
- Keep `src/app` for routing: pages and layouts compose features.
- `src/features/home-landing` owns every landing page section: hero, about, impact, projects, skills, and contact. Each has a folder in its `components/`. Never create a top-level feature folder for a landing section.
- The hero section keeps `id="home"`, because the navigation links to it and tracks it on scroll.

## 4. Icons

- Every icon is a component in `src/constants/icons/{global,social,skills}`, made from the Figma artwork. Don't use `lucide-react` or any other icon library.
- Before you add, change, or render an icon, read `.agents/skills/portfolio-icons/SKILL.md` and follow it.

## 5. Semantic HTML & native elements

- Render real HTML elements directly in JSX. Don't use Radix UI, `Slot`, `asChild`, or `data-slot`.
- Pick the element by meaning: landmarks (`header`, `nav`, `main`, `section`, `footer`), `article` for cards, `ul`/`ol` for lists, `dl` for metrics, `figure` for captioned media.
- Use one `h1` in the hero, `h2` for section titles, and `h3` for card titles.
- Use `button` for actions, and `Link` or `a` for destinations. Style links as buttons with `buttonVariants()`.
- Use `div` only for layout wrappers, and for decorative layers with `aria-hidden="true"`.
- Give each `nav` its own `aria-label`.

# Project skills

Before any design or UI work (pages, sections, components, tokens, Figma handoff), read `.agents/skills/portfolio-design-system/SKILL.md` and follow it.

Before any work on icons, logos, or skill marks, read `.agents/skills/portfolio-icons/SKILL.md` and follow it.

# Page building blocks

- Each route group's layout renders `<SiteNavigation items={…} />` with its own links, typed as `NavItem[]` in `src/config/navigation.ts`. The root layout has no navigation.
- Keep the navigation on the server. Only `ThemeToggle` and `NavActiveMarker` are client components, and `NavActiveMarker` stays inside `<Suspense fallback={null}>`. Never call `usePathname()` higher up.
- Every section sets its own background: `<Section surface="linen">` or `<Section surface="midnight">` from `@/components/layout/section`. Never put a background on the page or root layout.
- A section is as tall as its content. `Section` sets the same space above and below everywhere (`py-section`, and `py-section-wide` from `lg` up) and scales it with the screen (`zoom-content`). Give an element that must keep its size on screen a value divided by `var(--zoom)`. Never give a section a viewport height, or its own vertical padding. The exceptions are the hero, which has its own sizes, and the end of Contact, which leaves room for the footer's seal.
- Use `linen` for Home, About, Projects, and Contact, and `midnight` for Impact and Skills. The footer is a `midnight` panel of its own.
- Wrap content in `<Container>` from `@/components/providers/container` only where the design uses the page width. Leave full-width content, such as the marquee, outside it. Use `size="narrow"` for the navigation and footer.
- On `midnight`, use `text-midnight-title` and `text-midnight-copy`. The theme-aware text colors turn dark there in light mode.
