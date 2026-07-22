# Moulded Surface Website

Responsive 5-page React + Vite + TypeScript + Tailwind CSS website.

## Pages
- Home
- About
- Products
- Applications
- Contact

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Edit content
- Main content arrays: `src/data/site.ts`
- Pages: `src/pages/`
- Header/footer: `src/components/Layout.tsx`
- Images: `public/images/`

The supplied logo and generated design reference are included. Section images were locally prepared from the supplied design concept, so the project does not depend on remote image URLs. Replace sample phone, email and address details before production deployment.

## Included HD image assets

All supplied/generated website images are included in `public/images/` with descriptive filenames. The React pages are already connected to those files through `src/data/site.ts` and the page components.

Primary files include:
- `hero-reception.png`
- `about-vanity.png`
- `plain-series.png`, `granite-series.png`, `sparkle-series.png`, `pearl-series.png`, `alabaster-series.png`, `italian-series.png`
- `artistic-idol.png`
- Application images such as `kitchen-countertop.png`, `office-furniture.png`, `hotel-interior.png`, and `cafe-restaurant.png`
- `cta-vanity.png`
- `logo-original.jpg`
