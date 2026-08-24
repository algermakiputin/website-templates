# Adding a new template

This guide walks through adding a new Next.js template to the monorepo.

## 1. Scaffold the app

From the repo root, create a new Next.js app inside `apps/`:

```bash
cd apps
pnpm create next-app@16 my-template-name --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

Replace `my-template-name` with a descriptive kebab-case name (e.g. `saas-landing`, `portfolio-minimal`).

## 2. Update the package name

In `apps/my-template-name/package.json`, set a unique scoped name and add the `typecheck` script:

```json
{
  "name": "@templates/my-template-name",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "typecheck": "tsc --noEmit"
  }
}
```

Also add the shared workspace packages to `devDependencies`:

```json
"@templates/eslint-config": "workspace:*",
"@templates/tsconfig": "workspace:*"
```

## 3. Point tsconfig at the shared base

Replace the contents of `apps/my-template-name/tsconfig.json`:

```json
{
  "extends": "@templates/tsconfig/nextjs.json",
  "compilerOptions": {
    "paths": { "@/*": ["./src/*"] }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}
```

## 4. Use the shared ESLint config

Replace `apps/my-template-name/eslint.config.mjs`:

```js
import nextConfig from "@templates/eslint-config/next";
export default nextConfig;
```

## 5. Create an .env.example

```bash
touch apps/my-template-name/.env.example
```

Add any environment variables the template needs (commented out with descriptions).

## 6. Install dependencies

From the repo root:

```bash
pnpm install
```

## 7. Verify

```bash
pnpm --filter @templates/my-template-name dev
pnpm --filter @templates/my-template-name build
pnpm --filter @templates/my-template-name lint
pnpm --filter @templates/my-template-name typecheck
```

## 8. Add a README

Create `apps/my-template-name/README.md` covering:
- Template name and category
- Main features
- Local dev and build commands
- Vercel root directory (`apps/my-template-name`)
- Image and asset attribution placeholder

## 9. Update the root README

Add a row to the **Templates** table in [README.md](../README.md).

## 10. Commit

```bash
git add apps/my-template-name
git commit -m "feat: add my-template-name template"
```
