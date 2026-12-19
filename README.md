# Falak

Falak is a Next.js App Router site. The project includes the home page, the case-study index and six articles, Terms, Privacy, the design system, and a custom 404.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

```sh
npm run typecheck
npm run build
npm run preview
```

`npm run build` generates `out` for the Cloudflare Workers asset binding. `npm run preview` serves the static site and its pricing endpoint locally. For automatic deployment on Cloudflare, use `npm run build` as the build command and `npx wrangler deploy` as the deploy command.

The pricing endpoint uses Cloudflare’s IP country and cached Frankfurter AED reference rates. Local prices round upward to the next tier and markets outside the supported list see USD. The UAE uses the original AED amounts. A static host without the pricing endpoint displays the base AED prices.

## Project structure

- `src/app` contains the routes, layouts, and styles.
- `src/components` contains the shared interface, interactive elements, and Canvas illustrations.
- `src/content` contains the editable marketing, case-study, legal, and design-system content.
- `public/media` and `public/fonts` contain local imagery and font files. Font licenses are bundled alongside the files.

The project locally renders the marketing pages, booking announcement, feature illustrations, charts, and case summaries. Contact links open an email to Falak.

The site uses scroll-triggered entrances, pointer-responsive lighting, animated control states, and Canvas illustrations. The review carousel supports touch gestures and arrow keys. Effects adapt to the operating system's reduced-motion preference.
