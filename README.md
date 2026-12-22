# Cedrick Echano — Portfolio

My multidisciplinary creative portfolio, based on my original Figma design. It presents full-stack web development, UX/UI design, workflow automation, video editing, motion graphics and graphic design.

## Run locally

```sh
npm ci
npm run dev
```

Open the localhost address printed by Vite.

## Build and preview

```sh
npm run build
npm run preview
```

## Cloudflare Pages

- Framework preset: Vite / React
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: repository root
- Node.js: 22 (or a compatible supported version)

This source branch contains the updated portfolio, not a completed Cloudflare Pages deployment.

## Implementation

- React, Vite, CSS, GSAP ScrollTrigger and Lenis smooth scrolling.
- Responsive Figma-inspired layouts, reversible scroll animations, interactive poster previews and an infinite video carousel.
- Local optimized video files, including Maison Elaris, Bullet Ant and the Xed YouTube channel recording.
- Project case-study dialogs with original screenshots and read-only previews of published frontend designs. Live booking, account and inquiry features are intentionally disabled inside the previews.
- Fonts are bundled locally, with license files in `public/fonts/licenses`. The original design uses SF Pro in places; DM Sans is the fallback when the original typeface is unavailable. Some Figma effects are reproduced in CSS.
- The Instagram and Telegram profile destinations were not supplied; these are not linked to invented URLs.

## Contact

[echanocedrick@gmail.com](mailto:echanocedrick@gmail.com)
