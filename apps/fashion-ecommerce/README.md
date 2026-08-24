# Fashion E-commerce

**Category:** E-commerce / Fashion Retail

A minimalist fashion storefront built with Next.js App Router, featuring a full shopping experience with cart and product detail pages.

## Features

- Homepage with hero, product tabs, category tiles, editorial sections, and journal
- Shop page with product grid
- Product detail page (`/product/[slug]`)
- Cart page (`/cart`) with drawer cart overlay
- Cart context for global state
- Utility bar, header, and footer layout components
- Static export support (`output: "export"`)

## Stack

- Next.js 16.3.2
- React 19
- Tailwind CSS v4
- TypeScript 5
- Lucide React icons

## Local development

```bash
pnpm --filter @templates/fashion-ecommerce dev
```

## Build

```bash
pnpm --filter @templates/fashion-ecommerce build
```

## Vercel deployment

Set the **Root Directory** to `apps/fashion-ecommerce` when creating the Vercel project.

## Image and asset attribution

Product and campaign images in `public/images/` are for development only.
Replace with licensed images before deploying to production.
See `ATTRIBUTIONS.md` for any third-party asset details.
