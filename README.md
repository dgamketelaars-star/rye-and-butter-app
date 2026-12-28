# Rye & Butter · bakery ordering app

A mobile-first ordering interface for a neighbourhood bakery: browse today's menu by category, search, build a basket and order ahead for pickup. It's a portfolio project; the bakery is fictional.

**Live demo:** https://dgamketelaars-star.github.io/rye-and-butter-app/ (best viewed on a phone or in a narrow window)

## What's in it

- **Browse and filter.** Category tiles act as toggles (`aria-pressed`), and search is instant, case- and accent-insensitive, with a clear empty state.
- **Basket.** Add items with one tap, adjust quantities inline, see a running total in a sticky basket bar, and review everything in a bottom sheet.
- **Order flow.** Placing an order shows a confirmation with an order number and pickup time; closing it resets the basket.
- **Accessible.** Skip link, labelled controls, focus returned to the basket button after the sheet closes, 44 px touch targets and support for `prefers-reduced-motion`.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · Radix Dialog · lucide icons

## Run locally

```bash
npm install
npm run dev      # http://localhost:8080/rye-and-butter-app/
npm run build    # production build in dist/
```

Every push to `main` builds and publishes the site to GitHub Pages through `.github/workflows/deploy.yml`.

## Note

No real orders are placed.
