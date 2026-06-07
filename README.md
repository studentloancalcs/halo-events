# Halo Events — Premium Event Rentals

A modern, animated marketing + rentals site for [Halo Events](https://www.halo-events.com/).
Lounge & LED furniture, photo booths, cabanas, lighting and audio — with a live cart
that hands off to the existing Order-by-Date booking system.

**Live site:** https://studentloancalcs.github.io/halo-events/

## Features
- Premium dark theme with GSAP-powered animations (hero reveal, count-ups, parallax)
- Page-load preloader, scroll progress bar, cursor glow, 3D card tilt + spotlight, fly-to-cart
- 7 rental categories with a lightweight "preview + View all" home layout
- Shopping cart with quantity steppers, live totals, and localStorage persistence
- Fully responsive; respects `prefers-reduced-motion`

## Tech
Plain HTML, CSS and JavaScript — no build step. GSAP loaded via CDN.

## Run locally
Any static server works, e.g.:

```bash
npx serve .
```

Then open the printed URL.

## Files
| File | Purpose |
|------|---------|
| `index.html` | Page structure |
| `styles.css` | Theme + animations |
| `app.js` | Rendering, cart, animation logic |
| `data.js` | Product catalog & brand info |
