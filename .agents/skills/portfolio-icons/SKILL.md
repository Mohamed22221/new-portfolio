---
name: portfolio-icons
description: Adds, extracts, changes, and renders icons in this portfolio from the Figma artwork. Use whenever an icon, logo, skill or technology mark, social icon, or inline SVG is created, extracted from Figma, modified, or rendered.
---

# Portfolio icons

Every icon is a React component made from the approved Soft Canvas artwork. Icon libraries such as `lucide-react` are banned, and ESLint rejects them. Never redraw an icon from memory or replace it with a lookalike.

## 1. Check for an existing icon

Look in `src/constants/icons` first. Reuse an icon at another size or color through its props instead of adding a copy.

## 2. Get the artwork

1. Look for the SVG in the local design export, if this machine has it: `../delivery/Soft-Canvas/03-Assets/{Icons,Identity,Marquee,Skills}`, relative to the project root.
2. Otherwise use the Figma MCP on file `16tQKMLhpMz4Zkwl1sL1lL`. Load the `figma-design-to-code` skill, call `get_design_context` on the icon node, and compare the result with `get_screenshot`.
3. If neither is available, stop and ask the user for the SVG.

Use the resting state of the icon. Nodes named `Motion / …` also contain a `Pose=Lift` copy for hover, which code reproduces with a transform.

## 3. Choose the folder

| Folder | Contents |
| --- | --- |
| `global/` | Interface, navigation, theme, action, and metric icons, and the monogram |
| `social/` | GitHub, LinkedIn, mail, and other contact channels |
| `skills/` | Technology marks for Behind the Interface and the Hero marquee |

Name the file in kebab-case with an `-icon.tsx` suffix, such as `next-js-icon.tsx`. Export a named function with the matching name, `NextJsIcon`, and add it to the folder's `index.ts`.

### Full-color technology marks

The projects' technology strips and the skills wall show 44 full-color marks, several times each. Inline, they would weigh more than the rest of the page, so they are the one exception to component icons: files in `public/images/skills`, drawn by `TechnologyMark` next to a visible or screen-reader name. To add one, save the unchanged Figma mark as `<name>.svg` and add its name to `src/constants/technologies.ts`. jQuery and Bootstrap come from Devicon (MIT), because the design has none.

## 4. Write the component

Render `IconBase`, which applies `size`, `label`, `className`, and the accessibility defaults. Keep the `viewBox` and path data from the source unchanged.

Single-color icon: replace the exported color with `currentColor`.

```tsx
import { IconBase } from "@/constants/icons/icon-base";
import type { IconProps } from "@/constants/icons/types";

export function ExampleIcon(props: IconProps) {
  return (
    <IconBase viewBox="0 0 28 28" {...props}>
      <path stroke="currentColor" strokeWidth="2.33333" d="…" />
    </IconBase>
  );
}
```

Multi-color icon: keep the brand colors by default and support `monochrome`. Take the class name props only when the mark has main and accent paths to recolor. `global/monogram-icon.tsx` is the reference.

```tsx
import { IconBase } from "@/constants/icons/icon-base";
import type { MultiColorIconProps } from "@/constants/icons/types";

export function ExampleIcon({
  monochrome,
  primaryClassName = monochrome ? "fill-current" : "fill-[#149eca]",
  secondaryClassName = monochrome ? "fill-current" : "fill-[#ffffff]",
  ...props
}: MultiColorIconProps) {
  return (
    <IconBase viewBox="0 0 28 28" {...props}>
      <path className={primaryClassName} d="…" />
      <path className={secondaryClassName} d="…" />
    </IconBase>
  );
}
```

- Filling every path with one color can hide details that relied on contrast, such as letters inside a square. Look at the `monochrome` result, and leave out background paths or use the marquee artwork when it differs.
- Use camelCase attributes. Remove `xmlns`, `id`, comments, and clip paths that only repeat the `viewBox`.
- If a gradient, mask, or clip path must stay, get its `id` from `useId()`, because the same icon can appear more than once on a page.
- Don't use the `style` attribute.

## 5. Render it

- Size with Tailwind when it is responsive, `<GithubIcon className="size-4.75 lg:size-6" />`, or with `size={24}` when it is fixed.
- Color with a text utility, such as `text-ink dark:text-ivory`.
- Icons are decorative by default. When the icon sits in a link or button, name the control itself. Pass `label` only when the icon stands alone and carries meaning.
- Type an icon passed as data, such as a navigation item, with `IconComponent`.

## 6. Verify

Run `npm run lint`, `npm run typecheck`, and `npm run format:check`. Then compare the icon with the design in light and dark at each size it is used.
