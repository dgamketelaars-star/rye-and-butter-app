# Rye & Butter · bakery ordering app

A mobile-first ordering interface for a neighbourhood bakery: browse today's menu, build a basket and order ahead for pickup.

> **Demo website.** Rye & Butter is a fictional bakery and no real orders are placed. Built as a UX and front-end portfolio project; nothing you enter is sent or stored.

**[▶ View the live demo](https://dgamketelaars-star.github.io/rye-and-butter-app/)** (best viewed on a phone or in a narrow window)

<p align="center"><img src="docs/preview.jpg" alt="Two phone screens of the bakery app: the menu with category tiles, and the basket with a total and a Place order button" width="860"></p>

## The brief

Customers want to order their bread on the way to the bakery, with one thumb, in under a minute. The interface had to feel like a native app: fast to scan, quick to add to, and clear about what's in the basket and what it costs.

## UX decisions

- **Built for one thumb.** Large tap targets, the basket bar fixed at the bottom of the screen and actions within easy reach.
- **Add without leaving the menu.** One tap adds an item; the button turns into a quantity stepper in place, so there is no detour to a product page.
- **Always know the total.** A sticky basket bar shows the item count and running total; the basket opens as a bottom sheet that keeps the menu in view.
- **Find it fast.** Category tiles act as filters and search is instant and accent-insensitive, with a clear empty state and a way back to everything.

## What's in it

- **Menu:** four categories, nine products, prices in euros.
- **Basket:** inline quantity steppers, running total, bottom sheet with item lines.
- **Order flow:** confirmation with an order number and pickup time; closing it resets the basket.
- **Focus handling:** focus returns to the basket button after the sheet closes.

## Quality

- **Accessible:** skip link, semantic landmarks, one `h1` per page, visible keyboard focus, AA colour contrast, 44 px touch targets, labelled form fields and support for `prefers-reduced-motion`.
- **Tested:** 10 end-to-end checks in [`e2e/`](e2e/) run the production build in a real browser with Playwright, on desktop and phone widths. They cover category filters and search, basket quantities and totals, placing an order, the empty basket and focus return after closing the basket, along with keyboard focus, touch target size, horizontal overflow and console errors.
- **Responsive:** designed mobile-first and checked from 390 px phones to 1440 px desktops.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · Radix Dialog · lucide icons

## Run locally

```bash
npm install
npm run dev      # http://localhost:8080/rye-and-butter-app/
npm run build    # production build in dist/
```

To run the end-to-end tests:

```bash
npx playwright install chromium   # once
npm run build
npm run test:e2e                  # starts a preview server and runs the checks
npm run test:e2e -- <url>         # or test a deployed copy, e.g. the live demo
```

Every push to `main` builds and publishes the site to GitHub Pages through `.github/workflows/deploy.yml`.
