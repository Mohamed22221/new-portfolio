# Archived reference for Drafts only

# Portfolio design system

The approved design is [MH Orbit](https://www.figma.com/design/16tQKMLhpMz4Zkwl1sL1lL/Mohamed-Hamdy-Portfolio-Hero?node-id=49-8767). Use a pure white canvas, navy ink and a calm blue accent. Use neutral clear glass for the skills marquee. Keep the career timeline transparent in every state. The landing page contains only the approved blue layouts.

## Figma file structure

| Page | Contents |
| --- | --- |
| `Portfolio Landing` | The primary section holds the [wide hero](../../../../../assets/mh-orbit/blue/Hero-Wide.png), [mobile hero](../../../../../assets/mh-orbit/blue/Hero-Mobile.png) and About me previews. Keep one row per section with 1920 px and 430 px previews. Connect matching frames in Figma and render one scrolling page on the web. |
| `Components` | [MH Orbit identity and experience](https://www.figma.com/design/16tQKMLhpMz4Zkwl1sL1lL/Mohamed-Hamdy-Portfolio-Hero?node-id=49-8766), MH Orbit / Skills and timeline, buttons, contact controls and project cards. Use the MH Orbit collection and neutral navigation tokens. |
| `Assets` | UI and technology icons, the portrait, grid tile and glass components. Use the [MH mark](../../../../../assets/mh-orbit/blue/MH.svg) for the header and favicon and the [motion variant](../../../../../assets/mh-orbit/blue/MH-loader.svg) where appropriate. |

## Color

Use the Figma names below for semantic variables. In CSS, prefix the same names with `--color-` and replace `/` with `-`. For example, `text/primary` maps to `--color-text-primary`.

| Figma variable | MH Orbit value | Use |
| --- | --- | --- |
| `surface/page` | #FFFFFF | Pure white canvas |
| `surface/raised` | `#FFFFFF` | Solid panel and glass fallback |
| `surface/glass` | `#FFFFFFD6` | Frosted white fill at about 84% opacity |
| `surface/nav` | `#FFFFFF` at 65% | Neutral dock and wide contact glass |
| `surface/nav-header` | `#FFFFFF` at 72% | Fixed mobile header |
| `surface/selected` | `#FFFFFF` at 92% | White glass behind the current destination |
| `border/nav-rim` | `#FFFFFF` at 85% | Fine white glass edge |
| `border/nav-active` | #5E87C2 at 49% | 1 px inside blue outline around the current destination |
| `text/nav` | #1B304A | Navigation text |
| `icon/nav` | #415773 | Dock icons |
| `surface/glow` | #EAF2FC | Soft blue highlights |
| `surface/skills-banner` | #FFFFFF at 28% | Clear skills glass |
| `text/primary` | #15263D | Headings and primary text |
| `text/muted` | #53657B | Supporting copy |
| `text/accent` | #345F94 | Deep blue for small accent text |
| `text/inverse` | #FFFFFF | Reversed text |
| `border/subtle` | #283F5D at 14% | Decorative outlines and rules |
| `border/control` | #78899E | Controls |
| `action/primary` | #254B78 | Main CTA |
| `action/hover` | #1C3D66 | Web hover for dark CTA |
| `text/on-action` | #FFFFFF | Primary button label |
| `text/on-skills-banner` | #1D3859 | Skills text and icons |
| `action/hero` | #254B78 | Hero CTA |
| `text/on-hero` | #FFFFFF | CTA label |
| `focus/ring` | #345F94 | Keyboard focus |
| `accent/blue` | #4F7FB8 | Hero punctuation and mark |
| `text/timeline` | #465B73 | Inactive employers |
| `border/blue` | #6186B5 at 24% | Blue glass outline |

Keep inline links underlined. Use a 2 px focus ring with a 2 px offset so the surrounding surface separates the ring from the button fill. Use `border/control` where an outline is the only visible boundary of a control.

## Glass surfaces

- **Neutral Liquid Glass.** Use the Figma effect styles under `Neutral glass`. Use the white base tokens above with a fine vertical highlight from 59% white to 12% white at 46% and 18% neutral gray (`#DADAD6`) at the bottom. Use white highlights and black shadows. Avoid pink, violet and peach tints on navigation, including shadow colors. Keep text and icon opacity at 100%. In CSS, apply the blur to the backdrop. Keep focus rings distinct from the current destination outline.
- **Active destination.** Use `surface/selected` with a 1 px inside `border/nav-active` stroke and `text/primary` for both the active icon and label. Mark the current section with `aria-current="location"` when implemented. Keep the indicator free of dots. Apply the same treatment to whichever item is active.

- **Site background.** Repeat `Website background / Grid tile` on `surface/page` behind the entire page. Keep one grid origin across sections. Use 48 px spacing on desktop and 32 px on mobile, from a 144 px repeat scaled to 96 px on mobile. Use `text/muted` at 7.8% for fine lines, `text/accent` at 10.5% for every third line and `text/accent` at 15.5% for the small intersection dot.
- **Portrait backdrop.** Use the two components in `Assets / Solar glass`. Align `Solar glass / Back` and `Solar glass / Front` at the same origin in a 6:5 frame, 704 px wide on desktop and 376 px wide on mobile. The back contains the solar disc and rear arc. Use disc stops at 0%, 17%, 42%, 66% and 100% with `#FDFEFF`, `#EBF3FF`, `#C2D9F4`, `#93B7E2` and `#648DC5`. Set the surrounding glow to 80% opacity and its shadow to 36% alpha. Keep the rear arc at 80%, the front arc at 89% and the amber beads at 84% opacity. Use cool glass filters on the two arcs and beads. Keep all photo filters independent of the glass. The front arc passes over the jacket, below the face. The [rear arc](../../../../../assets/solar-arc-back.png), [front arc](../../../../../assets/solar-arc-front.png) and [glass bead](../../../../../assets/solar-pearl.png) are transparent artwork. Ignore pointer events on decorative layers.
- **Panel.** Use `surface/glass`, a 1 px `border/subtle` outline and 16 px of backdrop blur. Use the neutral glass effect style in Figma. On the web, apply `backdrop-filter: blur(var(--blur-glass))` to the panel and set `--blur-glass` to `16px`. Apply transparency to the fill so text and icons retain their full opacity.
- **Mobile header.** Use a 64 px full-width glass surface that stays at the top while the page scrolls. Use `surface/nav-header` with neutral highlights, 20 px of backdrop blur and a fine lower edge. Round the bottom corners to 12 px. Keep 24 px side padding inside the glass and reserve header space in the content layout. On the web, add the device's top safe-area inset when present.
- **Fallback.** Use `surface/raised` when backdrop blur is unavailable or reduced transparency is requested. Use the solid fill for sticky navigation over imagery. Reserve layered glass for decorative artwork and keep interactive text on a single readable surface.
- **Portrait.** Use the [transparent color portrait](../../../../../assets/mohamed-hamdy-hero-portrait-color.png) between the two glass layers. Use a 720 × 600 coordinate system and scale proportionally. Position the 600 px square photo at (69, −35). Use an open-top mask from x = 115 to x = 605, rounded at the bottom along the 245 px radius of the disc centered at (360, 309). Keep hair above the rim, the jacket inside the lower arc and the Next.js, React and TypeScript badges clear of the face. The [blue portrait](../../../../../assets/mh-orbit/blue/Portrait.png) is a static preview. Keep the subject separate for interaction. In the desktop Figma prototype, transition the portrait to grayscale on hover over 340 ms and restore its color when the pointer leaves. On the web, apply `filter: grayscale(1)` to the portrait itself with a `filter 340ms ease-in-out` transition for hover-capable fine pointers. Keep touch layouts in color and remove the transition when reduced motion is requested.
- **Header mark.** Use the MH Orbit vector signature in the identity slot, 44 px on desktop and 34 px on mobile. Keep the name alongside it.

## Typography and spacing

Use Space Grotesk for `Display`, `Heading` and the monogram, and Inter for titles, body and labels. If the portfolio includes Arabic, use Noto Sans Arabic for Arabic text, check line wrapping and alignment in RTL, and use logical CSS spacing and positioning. Use the same role names in Figma text styles and the frontend typography styles.

| Text style | Narrow size / line height | Wide size / line height | Weight |
| --- | --- | --- | --- |
| `Display` | 40 / 42 | 92 / 92 | 700 |
| `Heading` | 28 / 34 | 40 / 46 | 700 |
| `Title` | 20 / 28 | 24 / 32 | 600 |
| `Body` | 16 / 24 | 18 / 28 | 400 |
| `Label` | 14 / 20 | 14 / 20 | 600 |

The sizes above are in pixels for Figma. Use equivalent `rem` values on the web. Keep case-study prose near `68ch` where space allows.

In the hero, give the full name the wide `Heading` style. On narrow screens, display the name in the header identity and lead the hero with the role. Use `Display` for the role, with both lines in `text/primary` and the final period in `accent/blue`. At both sizes, place the `5+` experience metric on its own line above the actions and style the number at 34 / 36. Bind the 5 to `text/primary` and the + to `accent/blue` within the same text layer.

- **Spacing** uses `space/{n}` in Figma and `--space-{n}` in CSS, where `{n}` is the size in pixels. Start with `4, 8, 12, 16, 24, 32, 48, 64, 96`.
- **Corners** use `radius/control` at 12 px, `radius/card` at 24 px and `radius/dock` at 28 px. Map to `--radius-control`, `--radius-card` and `--radius-dock` in CSS.
- **Content container.** Use one centered container for the hero and every landing section. Cap it at 1440 px and leave at least 24 px per side below 768 px and 32 px per side from 768 px. This produces a 382 px container on the 430 px mobile frame and a 1440 px container with 240 px margins on the 1920 px wide frame. Use 64 px vertical section spacing below 768 px and 96 px from 768 px.
- **Full bleed.** Place edge-to-edge elements outside the shared container at the viewport level. The site grid, skills marquee and mobile glass header are full bleed. Keep the mobile header identity and contact action aligned with the container gutters.
- **Viewport height.** Use 1920 × 911 px for wide Figma review, based on a 1080 px screen with 169 px occupied by browser and OS chrome in the reference configuration. Use 430 × 850 px as the mobile viewport preview. At runtime, give each section `min-block-size: 100dvh`, with `100vh` as fallback, and let it grow when its content requires more room. Use the measured viewport directly. Reserve room for the site's own fixed mobile header and bottom dock within the page layout.
- **Layouts** use one project column on narrow screens and two from 768 px when the project cards fit. Verify both reference viewport sizes and the layout transitions when implementing the landing page.

## Component contract

Use the component names below in Figma and their equivalent in the frontend stack. Start with the variants a page actually needs.

| Component | Shared properties and behavior |
| --- | --- |
| `Button` | `variant` can be `primary` (`action/primary` fill and `text/on-action`) or `secondary` (`surface/raised` fill, `border/control` outline and `text/primary`). The hero's `Explore my work` link uses `action/hero` and `text/on-hero`. Place the secondary `About me` link beside it on both layouts, with a 12 px gap on wide screens, 10 px on narrow screens and matching 52 px height. Let the row wrap if the available width or text scaling requires it. Use `Label` text, `radius/control`, and a 44 px minimum height. Cover default, hover, focus, active and disabled where applicable. Use a button for actions and a link for navigation, even if both share the same visual style. |
| `NavigationDock` | Order the destinations Home, About, Projects and Skills. On wide screens, center the 424 × 60 px neutral glass dock with 24 px of background blur between the MH signature and name on the left and the `Get in touch` action on the right. On narrow screens, align the identity and compact `Get in touch` link to opposing edges of the glass header's 24 px gutters. Show the contact label and arrow directly on the header glass. Use 13 / 18 Inter for the contact label, a 13 px arrow, and a minimum 44 px target height. Use a centered 224 × 56 px fixed bottom dock with 28 px of background blur, with 48 px icon targets, accessible names and clearance for the device safe area. Use the white active destination with its thin blue outline. Keep the contact text dark and its arrow deep blue on both layouts. The wide contact control uses neutral glass with 24 px of blur. The compact link has a transparent background. |
| `SkillsMarquee` | A full-bleed band using `surface/skills-banner` and `text/on-skills-banner`, with 76 px height on wide screens and 48 px on narrow screens. Use the Neutral glass / Skills marquee effect style. Apply 24 px of background blur behind a 28% white base, a subtle neutral reflection and a 1 px white upper and lower rim. Keep the glass stationary as the track moves. Omit colored gradients and decorative arcs. Keep the track and glyphs fully opaque. Use the same treatment in all six phases on each layout. Use Space Grotesk Bold 25 / 32 on wide screens and 15 / 20 on narrow screens. Pair each label with a 22 px icon and a 10 px gap on both sizes. Separate the pairs with small diamonds and scroll a repeated track leftward at about 47 px/s. Use one semantic skills list in the frontend and hide visual repeats and decorative icons from assistive technology. Provide a visible pause control for an auto-playing web version and a static, readable list for reduced motion. |
| `TextLink` | Shared treatment for inline navigation. Provide default, hover and focus-visible styling. |
| `SectionHeading` | A heading and optional supporting text. Select the heading level from the page outline and use the `Heading` style for its appearance. |
| `About me` | Section 02 uses the shared grid, container and About navigation state. Keep the Hero grid across the section. Place the summary and experience deck on a solid white surface/raised panel with 24 px corners, no gradient or border, and a soft shadow (0 10px 32px -8px on desktop, 0 6px 18px -4px on mobile, navy at 9.5% plus 0 1px 4px at 3.5%). The [career timeline](../../../../../assets/mh-orbit/blue/Timeline.png) sits directly on the page grid. Keep the track and each employer target transparent, with no panel, pill, shadow or focus halo at rest. Distinguish the active stop with a larger blue dot, white center and semibold blue text. Leave keyboard focus visible. Use the same palette for every company illustration. Use the [wide](../../../../../assets/mh-orbit/blue/About-Wide.png) and [mobile](../../../../../assets/mh-orbit/blue/About-Mobile.png) layouts and [all ten states](../../../../../assets/mh-orbit/blue/Orbit-Components.png) from Figma. Keep the summary visible beside the card on wide screens and above it on mobile. Reserve Load More for a future experience page. |
| `About / Wide` and `About / Mobile` | The Employer variants in About me • Experience use LEADERLINE by default, then iKnowly, United Education, Easy Media Agency and Mostaql (freelance, started November 2020). The year and company form one target. Selecting it updates the card and active point together. Previous and next wrap across five entries. In code, use accessible button names with full company names and dates, keyboard activation and a polite announcement of selection. Keep the selection until another action. Skip the 190 ms dissolve for reduced motion. |
| `ProjectCard` | Use the glass panel treatment, `radius/card` and 24 px content padding. Include a title and summary with one clearly labeled navigation target. Project imagery and metadata are optional. Check long titles and cards with and without an image. |

Use this sequence for the skills marquee on both layouts. React, Next.js, TypeScript, JavaScript, Socket.IO, Web Push Notifications, Core Web Vitals, TanStack Start, TanStack Query, Tailwind CSS, shadcn/ui.

Use a single top-level page heading. Add work, case studies, about and contact sections according to the supplied material. Keep project copy grounded in the user's actual work and omit claims or metrics that have no supplied basis.

## Narrated experience and Selected Projects

- About has Ready and Playing variants per employer. Start only on a visitor gesture. The Figma prototype simulates 8 seconds per employer, from LEADERLINE to iKnowly, United Education, Easy Media Agency and Mostaql. Pausing in the prototype returns to the start of that chapter. These are temporary marks for a silent demo.
- For the site use one audio element. Replace the placeholder starts with cue times from the final recording. On timeupdate and seeked, select the last start at or before currentTime. Employer clicks seek to the corresponding cue, preserving playback state. Resume at the exact paused time. End playback after Mostaql. Provide a transcript, keyboard controls and accessible names. Hide playback until a recording exists.
- Selected Projects opens on Doueh. Previous and next cycle through Doueh, iKnowly Mentors, United Education and Mishnis Real Estate. Cards shows the four projects together. Each tile opens its matching slide. The Slides control returns to Doueh. Use a 420 ms shared transition for the overview and a 220 ms dissolve between slides. Respect reduced motion. Use the two-line heading TAKE A LOOK AT MY / RECENT PROJECTS. Place a persistent Slides / Cards segmented control at the right on both layouts. Keep both labels visible and identify the current view with a dark blue fill. In Slides show previous, counter and next underneath the heading. Cards opens the grid and Slides returns to the first project. The 03b row is a Figma preview of the grid, not a separate website section.
- Selected Projects uses a full-width white and ice-blue wave background under both views. Use the same CSS on both sizes from assets/mh-orbit/blue/selected-projects.css. Layer two white radial gradients over a linear gradient from white to #F2F7FE. Use only native gradient fills in Figma and CSS gradients on the web. Keep imagery inside project posters. Use Abril Fatface and the shared blue underline for the projects heading. The slide and gallery card share one white base with three identical radial highlights defined in :is(.project-slide, .project-card). Set data-project to doueh (gold and navy), iknowly (orange), united-education (blue) or mishnis (teal). Keep the center white and match the slide colors, opacity and gradient positions on each corresponding grid card. On wide screens keep the 70/30 split inside the card with a 405 px poster. At 382 px, use a 350 px landscape poster above the copy. Use original desktop and mobile screenshots within each branded composition. Show two specific engineering contributions on wide layouts and a compact summary on phones. Keep Visit Site linked to the external project. View More is an outlined secondary button reserved for a future internal case study per project. Keep that action unlinked in Figma and hide it on the live site until the route exists.
- Cards shows all four projects in one 1920 × 911 viewport or a 2 × 2 grid at 430 × 850. Place desktop and phone screenshots side by side on one landscape poster, then show the project name, a brief description and a Visit Site link. Selecting the body opens the project slide. Keep the external link independent and keyboard accessible. Permit the grid to grow when zoomed or localized.
- Gallery cards stay 342 × 436 px wide and 184 × 269 px on phones. Each poster uses the 382 / 221.25 aspect ratio, a 25% height increase at the same width. Keep both screenshots proportional inside the frame.

## Skills and section underlines

Use Space Grotesk Bold on About and Skills, and Abril Fatface Regular for the two-line project title. Keep the hero identity, body copy and navigation in their original typography. Use the shared cobalt underline (brush-underline.svg) on About, Projects and Skills and below the Engineer line of the hero role at both widths. Position the underline below the heading with enough clearance for the timeline and carousel controls.

Skills is the fourth section. Use the shared white grid and container. Show a short introduction, Doueh live auctions, the 60% iKnowly load time reduction and the Projects link on the left. Align 35 labeled icons in seven columns on the right. Stack the compact summary over five columns at 430 px. Allow the section to grow when zoomed or reflowed. Use skills.json in reading order and skill-icons for SVGs. Icons with visible labels use empty alt text. The list includes Web Push and TanStack Start from the original portfolio brief.

## Contact

The final section uses Get in touch. in Space Grotesk Bold, the shared cobalt underline, white grid and a warm paper note with two translucent tape strips. Keep all four fields visible with persistent labels. Show name, email, subject and message. Use Job opportunity, Freelance work, Collaboration, Technical question and Other. Place email, phone, LinkedIn and GitHub to the right on desktop and below the note on mobile. Each Get in touch header link navigates here. The Figma subject selector supports topic changes and Send message opens a mailto draft. The separate contact web example uses a prefilled draft until SMTP is configured. Never place credentials in client code.

### Availability and skills
Use a green availability dot next to Open to work and a transparent availability ring linking to the Mostaql homepage. Rotate I AM AVAILABLE • FOR WORK • clockwise around a stationary outlined envelope every 18 seconds. Use #202731 on white at 156 px wide or 112 px mobile. Pause on hover or focus and honor reduced motion. Keep LinkedIn and GitHub together. Behind the Interface is the only fully centered section. Stack the title, underline, description, icon rows (max 1184 px) and Projects button vertically. Keep Skills in navigation. Show 42 skills in three softly masked rows of fourteen icon tiles with a 28 second cycle. Move the middle row right and the other two left. Reveal names on hover, focus or touch. Use Let’s Build Intelligent Things as the wide contact closing line. Offer a static grid for reduced motion and a pause control on the web.


Place Download CV under the About summary only. On wide screens show PDF size and keep the player below it. On phones combine My story and Download CV inside one outlined 52 px rail with a separator and a centered Load More text link underneath. Use a warm neutral #F9F8F5 technology marquee for each project slide with #333230 labels and brand icons. Use the bundled PDF. For external Figma demos replace the local prototype URL with the deployed file URL.



