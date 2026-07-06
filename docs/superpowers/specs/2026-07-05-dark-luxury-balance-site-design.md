# Dark Luxury Balance Site Design

## Goal

Extend the selected jewelry-quartz top-bar style across the whole Open Quartz landing page while keeping the page readable and conversion-focused.

## Direction

Use the Dark Luxury Balance approach. The site should not become fully black. Instead, it should feel like a premium stone showroom: deep graphite quartz backgrounds, pale polished stone planes, restrained gold mineral highlights, and liquid-glass surfaces used consistently for buttons, chips, cards, and forms.

## Scope

- Add a site-wide theme hook class so the full-page style is explicit and testable.
- Keep the existing content, section order, and React data flow.
- Update CSS for the page background, hero, product cards, materials, process cards, contact block, form controls, buttons, and chips.
- Reuse the top-bar visual language: dark quartz, translucent glass, beveled highlights, subtle shadows, and gold accent lines.
- Preserve responsive behavior and avoid horizontal overflow.

## Section Design

The hero should sit on a darker quartz field with a luminous stone wash behind the headline. The location chip and primary/secondary CTA buttons should become glass controls that match the top bar.

Product cards should become translucent glass slabs with dark text on pale glass, mineral borders, and restrained hover lift. Material cards should feel like polished samples from the same premium collection, with stronger depth and clearer overlay.

The process section should move away from flat white cells and become a connected row of glass panels over a dark stone rail. Contact should remain the darkest conversion area, with form fields and contact chips matching the liquid-glass system.

## Verification

- A React test verifies the site-wide theme class is present.
- `npm test` verifies the behavior tests.
- `npm run build` verifies TypeScript and production output.
- Browser checks verify desktop and mobile layouts have no horizontal overflow and that the design visually matches the top-bar language.
