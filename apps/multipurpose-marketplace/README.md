# Multipurpose Marketplace

**Category:** E-commerce / Multi-category Marketplace

A feature-rich multi-department marketplace template with category browsing, faceted filtering, wishlist, and cart.

## Features

- Homepage with hero, category sidebar, product shelves, promotional banners, and deals
- Shop page with faceted filters and product grid (`/shop`)
- Category pages (`/category/[slug]`)
- Product detail page with gallery (`/product/[slug]`)
- Cart page with cart drawer (`/cart`)
- Wishlist page (`/wishlist`)
- Commerce context (cart + wishlist state)
- Department navigation with mobile drawer
- Benefits strip, newsletter form
- Static export support (`output: "export"`, `trailingSlash: true`)

## Stack

- Next.js 16.3.2
- React 19
- Tailwind CSS v4
- TypeScript 5
- Lucide React icons

## Local development

```bash
pnpm --filter @templates/multipurpose-marketplace dev
```

## Build

```bash
pnpm --filter @templates/multipurpose-marketplace build
```

## Vercel deployment

Set the **Root Directory** to `apps/multipurpose-marketplace` when creating the Vercel project.

## Image and asset attribution

Product images in `public/images/products/` are for development only.
Replace with licensed images before deploying to production.
See `ATTRIBUTIONS.md` for any third-party asset details.
