# Shri Balaji Finance & Real Estate

A responsive React and TypeScript portfolio site based on the public Instagram
profile for Shri Balaji Finance & Real Estate. The site presents financial,
real estate, and insurance services and directs visitors to Instagram to get in
touch. Visitors can switch between light and dark themes; their preference is
saved in browser local storage.

The interface uses Tailwind CSS v4 through the Vite plugin, with shared theme
tokens. Its parchment, forest-green, warm-gold, and terracotta palette is drawn
from the brand logo and carries through both light and dark modes.

## Pages

- `/` — Home and service overview
- `/services` — Services, approach, and FAQs
- `/properties` — Property listing placeholders
- `/about` — About and review placeholders
- `/contact` — Contact details and inquiry form

## Source layout

- `src/pages/` contains one TSX component for each route.
- `src/components/` contains shared navigation, footer, icons, and content blocks.
- `src/data/` contains the shared sample content and theme key.
- `src/App.tsx` sets up routing and the shared theme state.

The sample contact details, property listings, reviews, FAQs, and disclosure
copy should be replaced with verified information before publishing. The
inquiry form opens a prefilled email draft; it does not submit data to a server.

## Run locally

```sh
npm install
npm run dev
```

## Checks

```sh
npm run lint
npm run build
```

The hero photograph and display fonts are loaded from Unsplash and Google Fonts.

The GitHub Pages deployment workflow copies the built app to `404.html`, so
normal browser routes such as `/services` continue to work on refresh. The
Vite base path is configured for the `shri-balaji-finance-real-estate`
repository; update it in `vite.config.ts` if you use a different repository
name. Other static hosts should be configured to serve the app for unmatched
paths.
