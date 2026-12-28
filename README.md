# Velourine London

A premium UK fashion and beauty e-commerce storefront built with React and Vite. Monochrome editorial design system: ink on paper, square corners, hairline rules, spaced serif wordmark, mono price labels, ghost product photography on pale grey.

This is a front-end portfolio build. Products, orders, reviews and account details are sample data, and checkout is a labelled demo: no real payment is taken and nothing is sent to a server. State (basket, wishlist, orders, admin status changes) lives in the browser session and resets on reload.

## Run it

```bash
npm install
npm run dev      # local development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Deploy

Zero-config on both hosts; `vercel.json` and `netlify.toml` are included.

- **Vercel:** import the repo, framework preset Vite, build `npm run build`, output `dist`.
- **Netlify:** import the repo, build command `npm run build`, publish directory `dist`.

Routing uses React Router's `HashRouter`, so URLs look like `/#/shop` and `/#/product/aurelia-trench`. That means the built site works on any static host with no rewrite rules. Switch to `BrowserRouter` plus a SPA fallback rule if clean URLs are wanted.

## What is inside

- **Home:** rotating announcement bar, mega-menu navigation, full-bleed hero with slow Ken Burns drift, editorial statement, New Arrivals ghost grid, about panel, Styled By Us numbered looks with pulsing hotspots (tap a marker, choose a size, or add the whole look), Bestsellers, sale countdown to Sunday night, Club sign-up, personal stylist, giant footer wordmark.
- **Catalogue:** category chips, sort, and a filters drawer (search, size, colour, material, price) with active-filter count; quick-add size selector on every card.
- **Product pages:** gallery, colour swatches, size buttons with size-guide and find-my-size modals, instalments modal with 2/4/6 payment schedules, gift wrapping, stock states, waitlist for sold-out items, accordions, Shop The Look, Bought Together, reviews with write-a-review, sticky mobile add bar. No size is preselected; adding without one prompts.
- **Basket and checkout:** drawer with free UK delivery progress over £150, add-to-order upsells that ask for size, promo code `VELOURINE10` for 10% off, three-step checkout with UK postcode and card validation. Card details survive delivery-method and promo changes.
- **Account and admin:** demo sign-in, order history with tracking timeline, wishlist, saved addresses, reorder; studio admin page to advance order status, reflected in the account.
- **Content pages:** Collections, Journal articles, About, Contact, FAQ, Shipping and Returns, Size Guide, privacy and terms panels, GDPR cookie notice.

Prices are in GBP with UK spelling throughout. The layout is responsive with a mobile menu, search overlay, and `prefers-reduced-motion` support (static hero, no hotspot pulse).

## Tech notes

- React 18 components with hooks and context for store state; no `dangerouslySetInnerHTML`.
- Catalogue data lives in `src/data.js`; images are local WebP files in `src/assets/`, hero prioritised and below-fold images lazy-loaded.
- Fonts (Cormorant Garamond, Manrope, IBM Plex Mono) load from Google Fonts with system fallbacks.

## Portfolio case study

**Velourine London: UK fashion and beauty e-commerce flagship.**

Built as a pitch piece for high-paying UK fashion and beauty brands, Velourine London is a complete storefront rather than a landing page: a monochrome editorial design system, shoppable styled looks with hotspot markers, a filterable catalogue, product pages with instalments and size tooling, a working basket with promo codes and free-delivery thresholds, a validated three-step demo checkout, customer accounts with order tracking, and a studio admin view for fulfilment. It demonstrates commerce UX end to end (discovery, consideration, basket, checkout, post-purchase) in React, with honest labelling: sample catalogue data and a demo checkout, ready to wire to a real API, database and payment provider.
