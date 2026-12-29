---
name: portfolio-design-system
description: Design, implement, and review this personal portfolio using one shared design system across Figma and frontend code. Use for portfolio pages and sections, Figma handoff, design tokens, shared components, responsive layouts, and visual consistency fixes.
---

# Portfolio Design System

Use [the project design system](references/design-system.md) as the shared specification for Figma and frontend work. It contains the approved or current starting values and the names used on each side. Before editing, read the relevant sections and locate the project's existing token file, component implementations, and any Figma reference the user supplied.

## Portfolio Landing 2 · Soft Canvas

Use the approved Soft Canvas system in [the shared reference](references/design-system.md). Preserve the existing white weave, Midnight texture, pastel stickers and solid Ivory navigation bars. Orbit is archived on the Drafts page. Keep its shared dependencies intact and work on the approved design by default.

## Landing layout

Use desktop 1920 × 911 and mobile 430 × 850 previews. Use a centered 1440 px container and mobile gutters of 24 px. Use viewport height for primary sections, let contact grow, and size Impact and the footer to content. Keep the section boards, full-length frames and scrolling prototypes consistent.

## Apply the system

1. Identify the section, content hierarchy, layout and component states required for the task. Reuse existing system components and tokens. Add a component variant for a recurring need and keep unique section composition local to the page.
2. In Figma, use semantic variables, text styles, Auto Layout and component instances. Expose properties that affect layout or behavior in the frontend. Document content wrapping and responsive changes that a frame alone cannot convey.
3. In code, put primitive values in the shared token layer and consume semantic tokens through the current styling stack. Match Figma property names and variants where they describe the same behavior. Use the approved Figma reference for content and composition when implementing its screens.
4. If Figma, the reference, and code differ, use the latest explicitly approved project decision and record the intended resolution in the reference. In the absence of a later decision, use the reference for new work. When an authorized task changes the system, update the reference and the affected deliverables available within that task, and report any pending sync.

## Icons

For any icon, logo, or skill mark, follow [the icon workflow](../portfolio-icons/SKILL.md). Use it for every icon in a section handoff.

## Semantic markup checklist

- The section is a `section` with its approved `id`, and its title is an `h2` (`h1` in the hero only).
- Repeated items are `li` elements in a `ul` or `ol`. Project and experience cards are `article` elements with an `h3`.
- Impact metrics are a `dl` with `dt` for the label and `dd` for the value.
- Actions are `button` elements. Destinations, downloads, and email links are `Link` or `a` elements.
- Each remaining `div` is a layout wrapper or a decorative layer with `aria-hidden="true"`.

## Verify the work

Check the changed surface at narrow and wide widths, with realistic content and the project's actual languages. Review overflow, wrapping, keyboard focus, contrast, and any relevant interaction states. For design handoff, include behavior that code needs to reproduce. For implementation, use the project's existing build or checks when available and report which surfaces were verified.
