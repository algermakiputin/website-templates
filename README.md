# Website Templates

A pnpm + Turborepo monorepo containing production-ready Next.js website templates. Each template is an independent Next.js application with its own design system, components, and assets.

---

## Templates

| Template | Category | Description |
|----------|----------|-------------|
| [digital-agency](apps/digital-agency/) | Agency / Marketing | Bold dark-themed digital agency landing page with portfolio, team, services, and contact sections |
| [fashion-ecommerce](apps/fashion-ecommerce/) | E-commerce / Fashion | Minimalist fashion storefront with cart, product detail, shop, and editorial journal pages |
| [lunara-bay](apps/lunara-bay/) | Hospitality / Hotel | Elegant hotel landing page with booking form, gallery carousel, and newsletter section |
| [multipurpose-marketplace](apps/multipurpose-marketplace/) | E-commerce / Marketplace | Multi-department marketplace with category browsing, filters, wishlist, and cart |

---

## Screenshots

| digital-agency | fashion-ecommerce |
|---|---|
| _(screenshot placeholder)_ | _(screenshot placeholder)_ |

| lunara-bay | multipurpose-marketplace |
|---|---|
| _(screenshot placeholder)_ | _(screenshot placeholder)_ |

**Live demos:**
- digital-agency: _placeholder URL_
- fashion-ecommerce: _placeholder URL_
- lunara-bay: _placeholder URL_
- multipurpose-marketplace: _placeholder URL_

---

## Technology stack

- **Framework:** Next.js 16.3 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Workspace:** pnpm workspaces + Turborepo
- **Node.js:** ≥18 (tested on v26.6.0)

---

## Local setup

### Prerequisites

```bash
node --version   # >=18.0.0
pnpm --version   # >=9.0.0
```

Install pnpm if needed:

```bash
npm install -g pnpm
```

### Install all dependencies

Clone the repo, then from the root:

```bash
pnpm install
```

---

## Running a specific template

```bash
pnpm --filter @templates/digital-agency dev
pnpm --filter @templates/fashion-ecommerce dev
pnpm --filter @templates/lunara-bay dev
pnpm --filter @templates/multipurpose-marketplace dev
```

Each app starts on its own port (`next dev` defaults to `http://localhost:3000`; use `--port` to run multiple at once).

---

## Building all templates

```bash
pnpm build
```

Or build a single template:

```bash
pnpm --filter @templates/lunara-bay build
```

---

## Other root commands

```bash
pnpm lint         # lint all apps
pnpm typecheck    # type-check all apps
```

---

## Adding a new template

See [docs/adding-a-template.md](docs/adding-a-template.md) for step-by-step instructions.

---

## Deploying to Vercel

Each template deploys as a separate Vercel project. Set the **Root Directory** for each project:

| Template | Root Directory |
|----------|----------------|
| digital-agency | `apps/digital-agency` |
| fashion-ecommerce | `apps/fashion-ecommerce` |
| lunara-bay | `apps/lunara-bay` |
| multipurpose-marketplace | `apps/multipurpose-marketplace` |

**Steps:**
1. Push this monorepo to GitHub.
2. In Vercel → New Project → select the GitHub repo.
3. Set **Root Directory** to the app's path (e.g., `apps/digital-agency`).
4. Vercel auto-detects Next.js — keep the default build settings.
5. Repeat for each template.

> Templates with `output: "export"` in their `next.config.ts` produce a static site — no serverless functions required.
