# Alkama — Luxury Kashmiri Handicraft Atelier

A production-ready, editorial luxury e-commerce experience for a premium Kashmiri
handicraft brand, built with the Next.js App Router. Inspired by the feeling of houses
like Hermès, Loro Piana and Brunello Cucinelli — original design, no copied assets.

## Stack

- **Next.js 16** (App Router, Server Components, Server Actions) — note: `create-next-app`
  now ships 16; the code is App-Router compatible with Next 15.
- **TypeScript** everywhere
- **Tailwind CSS v4** (CSS-based `@theme` tokens)
- **Motion** (Framer Motion's successor) for luxury animations
- **Zustand** (+ `persist`) for cart, wishlist and UI state
- **React Hook Form + Zod** for forms and validation
- **Lucide** icons, **next-themes** for dark mode

## Design system

- Soft luxury palette (ivory, sand, walnut, forest, charcoal, subtle gold) defined as
  HSL tokens in `src/app/globals.css`, mapped into Tailwind via `@theme`.
- Light + dark themes, class-based, no flash (next-themes).
- Typography: Playfair Display + Cormorant Garamond (headings), Inter + DM Sans (body),
  loaded via `next/font`.
- Reduced-motion support, accessible focus rings, skip-to-content link, semantic HTML.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (41 static/SSG routes)
```

## Imagery

All photography is deterministic placeholder content from Picsum via `src/lib/images.ts`.
Replace the `img()` helper (or drop real files in `/public`) to use brand assets — nothing
else needs to change. Remote hosts are allow-listed in `next.config.ts`.

## Structure

```
src/
  actions/        Server Actions (newsletter, contact, checkout)
  app/            Routes: home, shop, shop/[category], product/[slug],
                  collections, about, blog, contact, checkout, sitemap, robots
  components/
    ui/           Primitives: button, drawer, accordion, rating, reveal, skeletons…
    layout/       Header + mega menu, mobile nav, footer, cart/wishlist drawers,
                  search overlay, cookie banner, announcement bar
    features/     Product card, add-to-cart, wishlist, shop filters, product gallery,
                  purchase panel, product details/reviews, checkout, forms
    sections/     Homepage sections (hero, collections, story, craftsmanship…)
    seo/          JSON-LD helper
  hooks/          use-hydrated
  lib/            data/ (products, categories, collections, artisans, articles),
                  filters, navigation, seo (JSON-LD builders), site config, utils
  store/          Zustand stores: cart, wishlist, ui
  types/          Shared domain types
```

## What's implemented

- **Homepage**: animated hero, featured collections, best sellers, the story of Kashmir,
  seven-craft grid, artisan spotlight, new arrivals, cinematic editorial banner, reviews,
  Instagram gallery, newsletter.
- **Shop**: listing with URL-driven filters (craft, colour, material, price, availability),
  sort, load-more pagination, mobile filter drawer; per-category landing pages.
- **Product page** (centerpiece): gallery with hover-zoom + fullscreen lightbox + thumbnails,
  sticky purchase panel (variants, quantity, add to cart, buy now, wishlist, share, delivery
  reassurance), storytelling accordions, artisan card, FAQ, reviews, related & recently viewed.
- **Cart**: slide-over with free-shipping progress, gift wrap, coupon (`KASHMIR10`, `ATELIER15`),
  totals — persisted to localStorage.
- **Checkout**: guest flow (contact, address, delivery method, demo payment) with live summary.
- **Editorial**: collections, heritage/about (history, values, artisans, mission), journal
  (blog index + articles with reading time), contact (WhatsApp/email/location, form, FAQ).
- **SEO/perf**: dynamic metadata, Open Graph/Twitter, JSON-LD (Organization, Website, Product,
  Breadcrumb), `sitemap.xml`, `robots.txt`, `next/image` optimization, SSG, code-split client islands.

## Full-stack layer (MongoDB + admin)

The storefront is backed by **MongoDB / Mongoose**. The original static data is seeded
into the database and the UI reads exclusively from it.

### Setup

```bash
cp .env.example .env.local      # then fill in values (MONGODB_URI, JWT_SECRET, Cloudinary)
npm run seed                    # admin + categories + products + homepage + coupons + reviews
npm run dev
```

Requires a local MongoDB (default `mongodb://127.0.0.1:27017/alkama`).

### Admin

- URL: `/admin` (protected by Edge middleware; redirects to `/admin/login`)
- Seeded credentials: **admin@example.com / ChangeMe123!** (bcrypt-hashed; change it)
- Auth: bcrypt + JWT (`jose`) in an HTTP-only, SameSite cookie; login is rate-limited (5/min/IP)

### Architecture

```
src/
  models/        Mongoose models — Admin, Product, Category, Order, Customer,
                 Review, Coupon, Homepage, Banner
  schemas/       Zod schemas (auth, product, category) shared by forms + APIs
  services/      Server-only data access. Storefront services map DB docs back to
                 the existing UI types; admin-* services power the dashboard
  actions/       Server Actions — auth (login/logout), admin product & category CRUD
  app/api/admin/ REST Route Handlers (GET/POST/PUT/PATCH/DELETE) + Cloudinary upload
  app/(storefront)/  Public store (its layout fetches the catalogue, ISR revalidate=60)
  app/admin/     Admin panel (login + protected dashboard, products, categories)
  lib/auth/      password (bcrypt), jwt (jose), session (cookies), middleware guard
  scripts/seed.ts  Idempotent seed
```

### What is wired up

- **Storefront → DB**: every product/category/review on the store comes from MongoDB.
  Client islands (search, wishlist, recently-viewed, shop filters) read the catalogue
  from a server-populated `CatalogProvider` context.
- **Admin**: dashboard with live stats, full **Products** CRUD (TanStack table, search,
  pagination, status filter, RHF + Zod form, Cloudinary drag-and-drop uploader with
  progress/reorder, delete confirm, Sonner toasts) and **Categories** CRUD.
- **REST APIs** for products & categories with Zod validation + auth on every method.
- **Security**: HTTP-only JWT cookie, middleware authorization, bcrypt hashing, Zod
  validation, login rate-limiting, secure response headers (`next.config.ts`).

### Cloudinary

Set `CLOUDINARY_CLOUD_NAME / API_KEY / API_SECRET` in `.env.local` to enable uploads
(only secure URLs are stored in MongoDB, with `quality:auto`/`format:auto`). Without
credentials the uploader still works via its **paste-URL** fallback.

### Admin sections (all live)

- **Dashboard** — live stats (revenue, orders, products, customers, reviews, low-stock).
- **Products** / **Categories** — full CRUD.
- **Homepage CMS** — edit the hero (text, CTAs, image) and the announcement bar; changes
  appear on the storefront immediately (`revalidatePath`).
- **Reviews** — moderation queue: approve / unpublish / delete; approving recomputes the
  product's rating and shows it on the storefront.
- **Coupons** — CRUD (percentage / fixed, min spend, usage limit, expiry). The cart and
  checkout validate codes against the database via a server action, and `usedCount`
  increments on each order.
- **Orders** — orders are created at checkout; list with status filter + pagination,
  detail view, and inline fulfilment / payment status updates.
- **Customers** — auto-created/updated at checkout with lifetime order count and spend.
- **Settings** — placeholder (store profile / shipping / tax) for a later pass.

### Storefront content controlled by admin

- **Hero + announcement bar** → Homepage CMS.
- **Best sellers / new arrivals / featured** → the Featured / Best Seller / New Arrival
  toggles on each product.
- **Products, categories, prices, stock, reviews** → their respective admin sections.

> Payment in checkout is intentionally a stub (no real charge) — integrate Stripe/Razorpay
> in `actions/checkout.ts`. Editorial collections, blog articles and artisans remain static
> content in `src/lib/data` (no model yet).
# alkama
