# Falak

Falak is a Next.js App Router rebuild of the public [Air template site](https://airtemplate.framer.website). The project includes the home page, the case-study index and six articles, Terms, Privacy, the design system, and a custom 404.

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
npm start
```

To build the static site for temporary hosting, run `FALAK_STATIC_PREVIEW=1 npm run build` and deploy the generated `out` folder.

## Project structure

- `src/app` contains the routes, layouts, and styles.
- `src/components` contains the shared interface, interactive elements, and Canvas illustrations.
- `src/content` contains the editable marketing, case-study, legal, and design-system content.
- `public/media` and `public/fonts` contain local imagery and font files. Font licenses are bundled alongside the files.

The project locally renders the marketing pages, booking announcement, feature illustrations, charts, and case summaries. Booking links use the destination from the reference site.

The site uses scroll-triggered entrances, pointer-responsive lighting, animated control states, and Canvas illustrations. The review carousel supports touch gestures and arrow keys. Effects adapt to the operating system's reduced-motion preference.
