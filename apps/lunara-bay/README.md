# Lunara Bay

**Category:** Hospitality / Hotel Booking

An elegant hotel and resort landing page with a booking form, gallery carousel, and newsletter section.

## Features

- Full-screen hero with booking form overlay
- Room and amenity showcase (Booking Mosaic)
- Photo gallery with carousel
- Location section
- Newsletter sign-up
- Supporting content / story section
- Mobile-responsive navigation with contact bar
- Static export support (`output: "export"`)

## Stack

- Next.js 16.3.2
- React 19
- Tailwind CSS v4
- TypeScript 5
- Lucide React icons

## Local development

```bash
pnpm --filter @templates/lunara-bay dev
```

## Build

```bash
pnpm --filter @templates/lunara-bay build
```

## Vercel deployment

Set the **Root Directory** to `apps/lunara-bay` when creating the Vercel project.

## Image and asset attribution

Hotel and room images in `public/images/` are for development only.
Replace with licensed images before deploying to production.
See `ATTRIBUTIONS.md` for any third-party asset details.
