# Flavora — sample restaurant site

A portfolio piece by **CodeMithuru**. The restaurant, menu, prices and people are made up, and the booking form doesn't send anything.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in /out
npm run deploy  # build + upload to Cloudflare
```

## Hosting

The site is a static export (`output: "export"`), hosted free on Cloudflare Workers (static assets) at https://flavora-codemithuru.flavora-restaurant.workers.dev. Run `npx wrangler login` once to connect your Cloudflare account, then `npm run deploy` builds and uploads `/out`. Config is in `wrangler.jsonc`.

## Stack

Next.js 16 (App Router), Tailwind CSS v4, TypeScript. Fonts are Young Serif and Hanken Grotesk via `next/font`. There's no animation library: a small IntersectionObserver handles reveals and video playback.

## Page

1. **Hero:** full-screen looping kitchen video.
2. **Intro:** the restaurant's story with offset photos.
3. **Sixteen hours in the kitchen:** a horizontal strip of six time-stamped video clips.
4. **Menu:** laid out like a printed menu with dotted leaders. On desktop, the photo changes to match the dish you hover.
5. **Film band:** a full-width video with a quote from the chef.
6. **From the room:** a photo grid with a keyboard-friendly lightbox.
7. **Come in:** hours, address and a validated booking form (demo only).

## Media

- **Videos** are free [Mixkit](https://mixkit.co/license/#videoFree) clips at 720p, self-hosted in `public/videos/` (about 42 MB in total, each with a `.jpg` poster frame). Each one only loads when it nears the screen and pauses when it scrolls away. With `prefers-reduced-motion`, only the poster frame shows.
- **Photos** are Unsplash images, stored locally as WebP in `public/images/`.

All content lives in `src/data/site.ts`.
