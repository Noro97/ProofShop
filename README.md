# Proof Shop

E-commerce demo built with Next.js 16, Tailwind CSS v4, shadcn/ui, Prisma + SQLite, and Zustand.

## Setup

```bash
bun install
cp .env.example .env
bun run db:push
bunx tsx prisma/seed.ts
```

## Develop

```bash
bun run dev
```

Open http://localhost:3000.

## Build

```bash
bun run build
bun run start
```

## Known limitations

- Single-page SPA-on-`/` view-state lives in component. Browser back-button does not preserve view.
- Search/filter state is local; deep-linking to filtered shop view is not supported.
- No SEO metadata per product (only site-level metadata).
- External product image URLs use Next `<Image unoptimized>` rather than the optimization pipeline.
- Stock numbers in product listings can go stale after a successful order until reload — there is no client cache layer.
- Read-only GET fetches in HomeView / ProductView / OrderSuccessView / ShopView log to console without a toast on failure.
- Orders POST API uses manual field validation rather than a zod schema.
- ESLint reports `react-hooks/set-state-in-effect` and `react-hooks/static-components` warnings from React 19 / shadcn primitives migration; they're not gating.
