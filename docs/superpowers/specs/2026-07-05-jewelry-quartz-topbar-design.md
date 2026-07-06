# Jewelry Quartz Topbar Design

## Goal

Make the Open Quartz top bar feel more expensive and elite by using the selected “jewelry contrast” direction: a dark quartz surface, moving pale veins, gold highlights, and translucent liquid-glass controls.

## Scope

- Update the top bar background only, keeping the existing landing page structure.
- Animate quartz veins and soft highlights with CSS pseudo-elements.
- Convert the desktop navigation, phone link, and new project-discussion CTA into liquid-glass pill controls.
- Keep the brand mark and logo readable on the darker top bar.
- Add a right-side “Обсудить проект” link next to the phone link.
- Preserve responsive behavior so the top bar does not overlap on smaller screens.

## Design

The top bar becomes a full-width dark stone band. The main background uses layered gradients for deep graphite quartz. Two pseudo-elements drift slowly across it: one carries the pale vein geometry, and another carries gold and white glints. The movement should be slow and subtle, supporting the luxury feel instead of distracting from the page.

Navigation and actions use a shared `.liquid-nav-link` style. The controls are rounded pills with transparent dark glass, backdrop blur, a bright beveled border, inner shadow, and hover lift. The phone link and “Обсудить проект” sit together in a `.topbar-actions` group.

## Verification

- A React test confirms the top-bar discussion CTA is rendered and points to contacts.
- `npm test` verifies the component behavior.
- `npm run build` verifies TypeScript and production build.
- A local browser check verifies the visual result on the running Vite app.
