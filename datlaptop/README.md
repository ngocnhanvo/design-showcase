# DAT® — Precision Laptop Store (HTML/CSS/JS concept)

This is a **static front-end design prototype** based on a user-approved long-scrolling DAT® laptop homepage concept. It is not the official store website, and all pricing, policies, testimonials and marketing information displayed in this prototype are **illustrative**.

## Files

- index.html — semantic Vietnamese storefront with main sections, dialogs, drawers and icon sprite.
- styles.css — responsive design system, transitions, hero aurora, product cards, sections, dark footer and reduced-motion rules.
- app.js — 12 sample laptops, working text search, quick brand/use-case filters, price/CPU/RAM filters, sort, cart and compare with localStorage, wishlist, interactive dialogs, three-slide hero, deal countdown, and local-rule-based AI shopping-guide simulation.
- assets/laptop.svg — original vector illustration, used across products; it deliberately does not pretend to be a real SKU photo.
- assets/favicon.svg — brand-themed icon.

## Try it

Open /datlaptop/ from the public GitHub Pages gallery. No package install or backend is required.

Use the catalog filters, search, compare buttons, cart controls and floating DAT Assistant. Shopping cart, chat and newsletter are UI demonstrations only; the website does not collect or transmit payments, real customer details, account information or email.

## Scope/limitations

- No connection to the original store database, inventory, orders, payments, real AI API or customer accounts.
- Prices and specifications are mock display data, not a sales offer.
- SVG hardware artwork, the showroom illustration and demo customer situations are not real evidence of a specific store, device or customer.
- Remote Google Fonts are optional; the fallback font stack keeps the UI readable offline.
- Intended for long full-page browsing on desktop and mobile. Accessibility includes labels, native dialog elements, keyboard ESC, logical navigation, and prefers-reduced-motion.

## QA

Run with Node 22+ and an installed Google Chrome: `node qa.cjs https://ngocnhanvo.github.io/design-showcase/datlaptop/ ./qa-output`. The script uses an isolated headless Chrome profile and the built-in Chrome DevTools Protocol; it checks desktop/mobile overflow, all homepage sections, product interactions and saves full-length screenshots.
