# Portfolio Landing 2 · Soft Canvas

[Soft Canvas](https://www.figma.com/design/16tQKMLhpMz4Zkwl1sL1lL/Mohamed-Hamdy-Portfolio-Hero?node-id=82-29476) is the approved design. Keep older Orbit work in [Drafts](https://www.figma.com/design/16tQKMLhpMz4Zkwl1sL1lL/Mohamed-Hamdy-Portfolio-Hero?node-id=95-113491). Preserve the legacy source components when working with their linked instances.

## Figma map

- [Sections](https://www.figma.com/design/16tQKMLhpMz4Zkwl1sL1lL/Mohamed-Hamdy-Portfolio-Hero?node-id=82-29476) contains the individual editable frames and the alternative Projects grid.
- [Full page](https://www.figma.com/design/16tQKMLhpMz4Zkwl1sL1lL/Mohamed-Hamdy-Portfolio-Hero?node-id=95-113490) contains desktop and mobile compositions. Use these for presentation and image exports.
- [Prototypes](https://www.figma.com/design/16tQKMLhpMz4Zkwl1sL1lL/Mohamed-Hamdy-Portfolio-Hero?node-id=82-37634) contains the fixed navigation, interaction states and scrolling flows.
- [Foundations](https://www.figma.com/design/16tQKMLhpMz4Zkwl1sL1lL/Mohamed-Hamdy-Portfolio-Hero?node-id=95-117171), [Components](https://www.figma.com/design/16tQKMLhpMz4Zkwl1sL1lL/Mohamed-Hamdy-Portfolio-Hero?node-id=95-117172) and [Layout](https://www.figma.com/design/16tQKMLhpMz4Zkwl1sL1lL/Mohamed-Hamdy-Portfolio-Hero?node-id=95-117173) are on page 02. Use MH Soft Canvas variables and Soft Canvas text and paint styles.
- [Assets](https://www.figma.com/design/16tQKMLhpMz4Zkwl1sL1lL/Mohamed-Hamdy-Portfolio-Hero?node-id=95-117751) contains skill tiles, identity artwork, original project images and surface samples.
- [Legacy Orbit](legacy-orbit.md) documents the archived design only.

## Layout

Use the same order in the individual frames, full-page compositions and prototypes. Keep the long compositions and prototypes aligned after edits. The long frames are separate compositions. Update their matching layers when editing individual sections.

| Section | Desktop y / height | Mobile y / height |
| --- | --- | --- |
| Hero with marquee | 0 / 911 | 0 / 850 |
| About | 911 / 911 | 850 / 850 |
| Impact in Numbers | 1822 / 513 | 1700 / 519 |
| Projects | 2335 / 911 | 2219 / 850 |
| Behind the Interface | 3246 / 911 | 3069 / 850 |
| Get in touch | 4157 / 911 | 3919 / 1180 |
| Footer | 5068 / 824 | 5099 / 736 |

Use Space Grotesk Bold for display type and Inter for UI copy. Keep the visible paper, ink outlines, colored offset shadows and soft pastel accents. The main layout uses a centered 1440 px container at 1920 and 382 px at 430. Treat full bleed as viewport width. Use the actual browser viewport when coding responsive screens.

## Portfolio Landing 02 / Soft Canvas only

Use the shared Figma paint style Soft Canvas / Midnight for Impact in Numbers, Behind the Interface and the dark footer panel on both viewports. CSS equivalent is linear-gradient(180deg, #040405, #0c0c0d 24%, #121213 39%, #0c0c0d 72%, #040405). Keep the light tiles and original heading typography. Use #fefeff headings and #d4d4d5 supporting text against Midnight. Use the shared Soft Canvas / Fog glass style for navigation.
Overlay the original Linen weave at 9.5% opacity (exposure -0.62, contrast 0.68, saturation -1) on Midnight in all three sections. Use white metric cards with ink outlines and solid shadows matching each icon (#FFDF6E, #94CFFF, #85E6BE, #FFA9C4). Offset 8px on both axes for wide screens and 4px for mobile.

### Soft Canvas / Behind the Interface

Use the left-aligned Contact heading style. Show the learning timeline for Node.js and MongoDB (Learning now), then PostgreSQL, NestJS and DevOps (Up Next), with Become a Full-Stack Engineer as the goal. No invented percentages. Render the 42 skill tiles as six alternating vertical columns on the right, stacked below the timeline across the full 382 px mobile container. Fade the vertical edges and loop each seven-tile period over 9.8s. Allow pause and respect reduced motion.

### Soft Canvas / Compact impact and career navigation

Impact in Numbers alone is exempt from the viewport minimum. Use a content-height band between About and Projects (513 px wide-layout height and 519 px mobile-layout height at reference sizes). Left-align the heading with the shared container. Keep 8 Projects Delivered / Web applications and 5/5 Client Rating. In About use five employer tabs with dates and a soft yellow selected tab with an offset shadow. Reuse the responsive Hero linen layers on every light section (32% weave and 11.5% paper). Preserve the dark sections separately.

### Soft Canvas / Fog glass and motion

Use a neutral glass gradient from #ECECEC at 78% to #D7D7D7 at 72% and back, with a white 72% inner rim. Apply background blur of 28px on desktop and 22px on mobile. Keep the foreground sharp. The contact envelope shares the Download CV fill #FFE8A3 with a shaded inner fold #EEC866. Float decorative illustrations by up to 7px. Use small translation with a 0.93 scale for the cursor and a 1.12 scale on hover for social icons. Keep link hit areas stationary. Respect reduced motion in web implementation.

Use #FFE8A3 for the current navigation destination. The desktop underline is 5px thick and 79% of the label width. On mobile use a 3px rim around the 56 × 44px active pill. Apply the Midnight gradient and a separate 9.5% Linen weave overlay to the torn marquee shape in every animation phase.

### Full-page vertical alignment and marquee marks

Balance visible content within each full-page section using equal top and bottom optical space. Measure the hero between the navigation and the torn marquee edge, and the footer inside the dark panel, excluding the boundary seal. Preserve the section heights. Each of the eleven hero marquee labels is followed by its own #FFD400 logo (42 px desktop and 22 px mobile), including both copies of the loop. Use the bell and gauge for Web Push and Core Web Vitals.

Impact in Numbers uses equal visible space above and below the content, 80 px on desktop and 48 px on mobile. The measured heights exclude navigation.

## Soft Canvas dark

Light remains the default. The separate dark boards are below Light on the same page. [Sections](https://www.figma.com/design/16tQKMLhpMz4Zkwl1sL1lL/Mohamed-Hamdy-Portfolio-Hero?node-id=104-27076) · [Full page](https://www.figma.com/design/16tQKMLhpMz4Zkwl1sL1lL/Mohamed-Hamdy-Portfolio-Hero?node-id=104-32217) · [Prototypes](https://www.figma.com/design/16tQKMLhpMz4Zkwl1sL1lL/Mohamed-Hamdy-Portfolio-Hero?node-id=104-36619)

Use MH Soft Canvas · Dark variables and the Dark / Soft Canvas About and Projects variants. Keep the same layout, type and animation timings. Under data-theme="dark" use --sc-canvas with normal weave at 8.7% for Home, About, Projects and Contact. Use --sc-panel and --sc-raised with --sc-title and --sc-copy. Preserve Midnight bands, white statistic cards, pastel controls and their original dark ink. Use ivory navigation icons on glass and dark ink on the active mobile button.

### Theme switch

Place the theme control after mail in the upper glass navigation. Keep bottom navigation reserved for sections. Light shows a moon on Sky, dark shows a sun on Butter. Use a 44 px desktop or 40 px mobile hit area. Set the accessible name to Switch to dark mode or Switch to light mode. Preserve scroll position during the 250 ms dissolve and skip motion for reduced-motion users.

## Approved hero changes in code · 2026-12-29

These decisions replace the Figma hero where they differ. Figma still shows the earlier version.

- The role is Senior Full-Stack Engineer. Its middle word rolls between Full-Stack and Frontend in #FFD400, with an ink outline in Light for contrast.
- The description starts with 5+ years in bold and names React, Next.js, TypeScript and Express.js. The applications and countries follow on every screen. On phones the hero fills the container, with the full name on one line.
- The Web Development sticker rolls through Web Development, Frontend, Full-Stack and Real-time Apps. The Coding sticker is now a skills sticker with React, Next.js, TypeScript, JavaScript, Node.js and Express. Both keep their original size.
- On page load the greeting, name, role and description start blurred and sharpen in order: the heading letter by letter, the description word by word. The portrait pops in after the greeting. It plays once.
- Card icons move only on hover. The skills band slows to a stop on hover instead of stopping at once.
- The skills band pauses on hover, moves by drag, swipe, trackpad or arrow keys, and stops or restarts on click, tap or Space. It has no pause button.
- The top bar and the mobile dock are solid Ivory with an ink outline and a 3 px offset shadow, instead of gray glass, so they look the same over light and dark sections. In dark they are half Butter tone and half black, `bar-dark`, with a lighter `bar-dark-line` outline, so they stand out from the page. The dock shows a label under each icon, 61 px high in all, and a small tab hangs from its top edge over the current item. In both bars the current item's label, icon and marker share one yellow: `bar-active` in light, because Butter can't be read on Ivory, and Butter in dark.
- The top bar floats 16 px from the top on wide screens. Below 1024 px it is attached to the top edge of the screen and rounded only at the bottom, and the dock is attached to the bottom edge and rounded only at the top, both by 20 px.
- The hero is as tall as its content on every screen. It never fills the viewport, and the skills band closes it.
- The theme toggle plays one short, muted note, like a fingertip on wood. No quick clicks, ringing bells or gliding tones.
- On wide screens the three hero cards are horizontal, like the mobile ones, and about 106 px high instead of 212 px, so the skills band shows on laptop screens.
- Phones show two cards, without Get in touch. Portrait tablets show all three stacked at full width, with larger type and cards that grow with the screen height. Landscape tablets show three in a row. Tablets keep the mobile top bar and dock below 1024 px.
- The Express icon comes from Devicon (MIT), because the design has none.
- On wide screens the skills band is 72 px high with 34 px type, instead of 100 px and 49 px.

## Approved About and Impact changes in code

These decisions replace the Figma sections where they differ. Figma still shows the earlier version.

- Every section is as tall as its content, never the viewport. The sections after the hero have the same space above and below: 80 px in the 2400 px view and less on narrower screens, down to 48 px.
- The professional summary says Full-Stack, like the hero. The employer job titles stay as in the CV. The years metric says Full-stack engineering.
- Company names use normal capitalization: Leaderline, not LEADERLINE.
- The employer cards form a deck. The edges behind the front card are the next (Sky, right) and previous (Butter, left) employers. A swipe, a mouse drag, an arrow, an edge or a tab turns the front card to the back.
- The story player and Download CV share one Sky pill on every screen, as in the mobile frame, without the file size.
- The Listen to my story player says Coming soon when pressed, until the recording's path is set in `about-content.ts`. Load More stays hidden until there is an experience page.
- The five employer illustrations are AVIF files at three times their 416 × 136 size, one set for both themes.
- Below 1280 px the employer tabs sit on their own row, inside the container. Phones keep the small Figma tabs. When the screen is too narrow for all five, the tabs keep their width and the row scrolls by swiping or dragging. The selected tab moves to the middle.
- Below 1024 px and on portrait tablets, the card sits under the summary.
- The Client rating card opens the Mostaql profile in a new tab.
- Impact cards count their number out in small marks: five bars, the country codes SA, DE, TR and KW, eight tiles and five stars. The numbers roll up from 0 once, when the section first scrolls into view.
- In the dark theme the impact cards use the same dark surface and border as the About cards, with the pastel shadows, tiles and marks unchanged.
- Under a mouse, or for a moment after a tap, an impact card lifts, its shadow grows, it fills with its own pastel and its icon moves. Reduced motion keeps only the color.

## Approved Projects, Skills, Contact and footer changes in code

These decisions replace the Figma sections where they differ. Figma still shows the earlier version.

- Projects opens on Slides, an endless carousel. In the Cards view the whole card is one link that opens the live site in a new tab. On a slide the picture opens the live site too, and a drag that starts on it still turns the slide. View More stays hidden until there are project pages.
- Each project's technologies move in a strip that works like the hero's skills band: it stops on hover, moves by drag, swipe, trackpad or arrow keys, and never turns the slide. Every moving band uses `MarqueeViewport`.
- The skills wall has six columns that move without end: the first up, the second down, the third up, and so on. From 1280 px wide it is as wide and as tall as the whole left side, from the title to See projects. Hovering stops it and shows the name of a skill.
- Skills is at most about 90% as tall as a laptop screen (85% at 1366 × 768, 74% at 1440 × 900), from its content alone.
- The backend card says Node.js / Express, MongoDB and PostgreSQL are in use, and NestJS and DevOps are next. Its goal is Go deeper on the backend, because the hero already says Full-Stack Engineer.
- Project copy says what I built and with which technology, not what the product does.
- The envelope and the footer say full-stack instead of frontend.
- The letter slides out of the envelope once, when Contact first scrolls into view, and rises a little on hover.
- The contact form sends through the mailbox in `.env.example`. If it can't send, it keeps the message and offers the visitor's own email app.
- The seal on the edge of the footer turns slowly around its envelope.
- Links to sections use `SectionLink`, because a Next.js link does nothing when the address already ends in that section.

## Size on every screen

- The hero has its own sizes. Every other section and the footer use `zoom-content`, one factor for their text, spacing and cards together: 100% at 2400 px wide, 88% at 1920 px, 85% at 1440 px, and 88 to 90% on tablets and phones. At 1440 px their content is as wide as the hero cards. Side gutters keep their size on screen, so every edge lines up.
- From 1024 px wide the top bar is as wide as the sections and uses `zoom-bar`, a fifth larger than they are. Its links are about 17 px on laptops.
- Section titles use `text-title` from 1024 px up, which also follows the screen: about 62 px at 2400 px wide, 44 px at 1920 px and 37 px at 1440 px. On phones they are about 22 px, and Selected projects about 18 px because it shares its row with the view switch.
- After the zoom, labels stay near 11 px on wide screens and 10 px on phones, and form fields stay at 16 px on phones and tablets so iOS doesn't zoom the page.
- The page ends on the same linen as Contact. The footer is only the dark panel, and its seal overlaps the end of Contact.
- The envelope is a third larger than the scale alone would make it.

## Home screen app

- The site installs as an app from `src/app/manifest.ts`, with the name Mohamed Hamdy. It opens without the browser's bars.
- The app icon is the MH mark in its light colors on Butter. Files are in `public/icons`, with `src/app/apple-icon.png` for iOS. The maskable ones leave more room around the mark, because Android cuts them to its own shape.
- The phone's status bar takes the color of the top bar in both themes (`themeColors` in `src/config/site.ts`, kept in step by `ThemeColor`).
- The bars and `Container` stay clear of notches with `safe-area-inset-*`.
- It needs a connection. There is no service worker.
