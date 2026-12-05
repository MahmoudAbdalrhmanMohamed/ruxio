# Ruxio

Portfolio and studio site for Ruxio, built with Resux (`resuxjs`) using native `resux:i18n` (English default at `/` + Arabic RTL at `/ar`), dark + light themes, and Schema.org JSON-LD.

## Live & Contact
- Production URL: https://ruxio-site.vercel.app
- Contact Email: `mahnoudhouda5632523@gmail.com`
- GitHub: https://github.com/MahmoudAbdalrhmanMohamed
- LinkedIn: https://www.linkedin.com/in/mahmoud-full-stack

## Run
```sh
npm install
npm run dev
```

## Build and start
```sh
export RESUX_HALAL_REPORT_SIGNING_SECRET="<private random string, 32+ chars>"
npm run build
npm run start
```

## Architecture & Edit Guide
- Shared brand data, verified GitHub/live projects, and Schema.org builders: `shared/site-data.ts`
- Page SEO builder helper: `utils/seo.ts`
- Pages (EN `/` + AR `/ar/*` via `resux:i18n`): `pages/index.vue`, `pages/work.vue`, `pages/services.vue`, `pages/resux.vue`, `pages/contact.vue`
- Styles and design tokens: `public/styles.css`
- Pre-paint language/theme bootstrap & SSR JSON-LD injection: `server/middleware/theme-init.ts`
- SEO & GEO validation suite: `npm run test:seo` (`scripts/validate-seo.mjs`)

Fonts: Bricolage Grotesque and IBM Plex Sans Arabic (SIL OFL), in `public/fonts`.
