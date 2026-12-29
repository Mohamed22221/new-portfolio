# Mohamed Hamdy Portfolio

Next.js (App Router, Cache Components, PPR), TypeScript, Tailwind CSS v4 and shadcn/ui.

Project rules are in [AGENTS.md](AGENTS.md).

## Commands

- `npm run dev`: start the development server
- `npm run build` / `npm start`: build and serve for production
- `npm run lint`, `npm run typecheck`, `npm run format:check`: checks

Add a shadcn/ui component with `npx shadcn add <name>`, then adapt it to [AGENTS.md](AGENTS.md): import `cn` from `@/lib/utils/cn`, replace Radix UI with native elements, replace its icons with ours, remove `data-slot`, and uninstall any Radix UI or icon package it added.

## Contact form

The form sends its messages by email. Copy `.env.example` to `.env.local` and fill in the mailbox, and set the same variables on the host. Without them the form offers the visitor's own email app instead.

## Structure

```text
src/
  app/          routes, root layout, globals.css
  features/     home-landing (hero, about, impact, projects, skills, contact)
  components/   shared UI: ui, layout, providers
  hooks/  lib/  types/  config/
  constants/    icons (global, social, skills)
  styles/       Tailwind theme and tokens
```
