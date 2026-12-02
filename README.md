<div align="center">

<img src="docs/brand/logo.png" width="112" alt="khaleq" />

# khaleq

**A multilingual B2B storefront for industrial parts — catalogue, quotes, orders and a self-hosted admin, without WordPress or cPanel.**

Next.js 16 · React 19 · TypeScript · Cloudflare Workers · D1

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-000000?logo=nextdotjs)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.3.1-087ea4?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript)](https://www.typescriptlang.org)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-f38020?logo=cloudflare)](https://workers.cloudflare.com)

</div>

> **© 2026 Khaleq Salehi. All rights reserved.** This is a proprietary product, not open source. See [LICENSE](LICENSE).

---

## What this is

khaleq is a complete storefront for a company that sells industrial parts: bearings, power transmission, pneumatics and hydraulics, sensors and instrumentation, industrial electrical, cutting tools, fasteners and electric motors.

It is built for the way industrial buyers actually purchase. A maintenance engineer does not always want to press "buy now" — they need the exact SKU, the tolerance, the drawing, the lead time and a written price. So every product page carries real specifications and a technical drawing, the cart turns into a proforma invoice, and any part can be sent as a request-for-quote in one click.

The whole stack is owned by one repository. There is no CMS plugin to update, no hosting panel to fight, no theme marketplace. Edit a file, run one command, and the site deploys to the edge.

---

## Screenshots

All screenshots are taken from the English storefront at 1440 px.

**Storefront** — hero, live catalogue search and the category rail.

![Storefront home](docs/screenshots/en-home.png)

**Catalogue** — filtering by category, brand and price, with sorting and pagination over the full product set.

![Catalogue](docs/screenshots/en-catalog.png)

**Category listing** — one part family, with its own copy and meta per locale.

![Category listing](docs/screenshots/en-category.png)

**Product page** — SKU, live stock, pricing tiers, dimensions, bearing type and an SVG technical drawing.

![Product page](docs/screenshots/en-product.png)

**Request a quote** — the RFQ form that turns any part number into a tracked quotation.

![Request a quote](docs/screenshots/en-quote.png)

**Technical notes** — the journal index with reading time, tags and dates.

![Technical notes](docs/screenshots/en-blog.png)

**Article** — long-form technical writing with `Article` structured data.

![Article](docs/screenshots/en-article.png)

**Contact** — phone, WhatsApp, email and Telegram in the page body and the footer.

![Contact](docs/screenshots/en-contact.png)

---

## Highlights

- **Three locales, one codebase.** Persian (default, RTL), English and Arabic (RTL), each with its own URL prefix, translated catalogue content, translated metadata and a language switcher that stays on the current page.
- **SEO built into rendering, not bolted on.** Per-page canonical URLs, `hreflang` alternates for all three locales plus `x-default`, a generated `sitemap.xml` carrying `xhtml:link` alternates, `robots.txt`, Open Graph tags and JSON-LD for `Organization`, `Product`, `BreadcrumbList` and `Article`.
- **Real catalogue semantics.** 8 categories, 40 products, 18 brands, per-locale names, summaries, descriptions and meta, plus stock, lead time, minimum order quantity, pack size, unit and a technical drawing per part family.
- **Guest checkout with proforma.** Cookie cart, no account required, server-side price recalculation, order numbers, a public order status page and a printable proforma. Payment is bank transfer today; the order model is ready for a gateway.
- **Request for quote (RFQ).** Any product can be sent for quotation with quantity and notes; quotes arrive in the admin with their own numbering and status flow.
- **A real admin panel.** Create, edit and delete products, move orders through their statuses, read quotes, manage articles. Password login with an HMAC-signed cookie; no third-party auth service.
- **Zero-dependency data layer.** D1 (SQLite) through prepared SQL statements — no ORM, no migration tool. Schema and seed install themselves on first request and are idempotent.
- **No image CDN required.** Product artwork is generated as inline SVG technical drawings, so the catalogue stays sharp at any size and weighs kilobytes instead of megabytes.

---

## How it is put together

```mermaid
flowchart LR
  A[Browser] -->|HTTP| B["Next.js App Router<br/>Cloudflare Workers"]
  B --> C["Server Components<br/>catalogue, product, article"]
  B --> D["Server Actions<br/>cart, checkout, quote, admin"]
  D --> E[(D1 / SQLite)]
  C --> E
  B --> F[R2 bucket<br/>framework cache]
  B --> G[Static assets<br/>fonts, images, SVG]
```

- **Rendering.** Catalogue, product, article and static pages are React Server Components. Interactive pieces are small client components: cart quantity form, filters and sorting, language switch.
- **Mutations.** Everything that writes goes through server actions in `app/actions.ts` — add to cart, checkout, RFQ, login, product CRUD, order status. Prices are always recomputed on the server from the database, never trusted from the client.
- **Cart.** Stored in an `httpOnly` cookie as `productId x quantity` pairs. No cart table, no session store, no stale rows.
- **Localisation.** `proxy.ts` (Next 16's middleware entry) resolves the locale prefix, redirects `/` to the default locale and forwards the locale and pathname to the root layout through request headers.
- **Database bootstrap.** `lib/db.ts` caches a connection per isolate; on first use it applies `SCHEMA_SQL`, then seeds categories, products, articles and static pages when `meta.schema_version` is absent.

### Data model

| Table | Purpose |
| --- | --- |
| `categories`, `category_i18n` | Category tree with per-locale name, blurb and meta |
| `brands` | Manufacturer list used for filtering and product JSON-LD |
| `products`, `product_i18n` | Price, stock, lead time, MOQ, pack size, unit, drawing key and specs JSON, with per-locale copy |
| `articles`, `article_i18n` | Technical journal posts with author, date, reading time and tag |
| `pages` | About, contact, FAQ, shipping, terms and privacy, per locale |
| `orders`, `order_items` | Order header with totals and status, line items with a price snapshot |
| `quotes` | RFQ submissions with number, status and a free-form item list |
| `newsletter` | Email capture from the footer |
| `meta` | Schema version marker |

Nine indexes cover the catalogue and admin read paths: category, brand, price, featured, locale plus name, order items and published articles.

---

## Routes

| Path | What it does |
| --- | --- |
| `/[locale]` | Home: hero, live search, category rail, featured parts |
| `/[locale]/catalog` | Full catalogue with filters, sorting and pagination |
| `/[locale]/c/[slug]` | Category listing |
| `/[locale]/p/[slug]` | Product page: specs, drawing, add to cart, RFQ |
| `/[locale]/search` | Query results |
| `/[locale]/cart`, `/checkout`, `/order/[number]` | Cart, guest checkout, order status and proforma |
| `/[locale]/quote` | Request for quote |
| `/[locale]/blog`, `/[locale]/blog/[slug]` | Journal index and article |
| `/[locale]/[slug]` | Static pages: about, contact, FAQ, shipping, terms, privacy |
| `/sitemap.xml`, `/robots.txt` | Generated with locale alternates |
| `/admin/login` | Admin sign-in |
| `/admin` | Dashboard: counts, recent orders, recent quotes |
| `/admin/products`, `/admin/orders`, `/admin/quotes`, `/admin/articles` | Management screens |

---

## Getting started

**Requirements:** Node 20+ or Bun; Wrangler is already a dev dependency.

```bash
bun install
cp .env.example .env      # then fill in the two admin values
bun run dev               # http://127.0.0.1:3000
```

The first request creates the local D1 database, applies the schema and seeds the catalogue. No separate migration step.

| Variable | Required | Purpose |
| --- | --- | --- |
| `ADMIN_PASSWORD` | Production: yes | Admin panel password. Set a long random value before deploying. |
| `ADMIN_SECRET` | Production: yes | HMAC key that signs the admin session cookie. Rotating it signs everyone out. |

Local state lives in `.wrangler/state`. Delete that directory to rebuild the database from the seed.

```bash
bun run typecheck   # tsc --noEmit
bun run build       # next build
```

### Deploying to Cloudflare

```bash
bunx opennextjs-cloudflare build
bunx wrangler deploy
```

Create a D1 database, put its `database_id` in the Wrangler config, and store the two admin values as Worker secrets:

```bash
bunx wrangler d1 create khaleq-db
bunx wrangler secret put ADMIN_PASSWORD
bunx wrangler secret put ADMIN_SECRET
```

The included Wrangler config also binds an R2 bucket used by the framework cache; the catalogue itself lives in D1 only.

---

## Project structure

```
app/
  [locale]/            storefront routes, per-locale layout and metadata
  admin/               login, dashboard, product, order, quote and article screens
  actions.ts           every server action: cart, checkout, RFQ, admin
  sitemap.xml/         generated sitemap with locale alternates
  robots.ts            robots policy
components/            header, footer, product cards, filters, drawings, icons
lib/
  schema.ts            SQL schema and version marker
  seed.ts              catalogue, articles and static page content
  db.ts                D1 connection and idempotent bootstrap
  store.ts             catalogue, category, product, article and page queries
  orders.ts, cart.ts   cart cookie, totals, order creation
  auth.ts              admin password check and signed session cookie
  i18n.ts              three-locale dictionary
  seo.ts               metadata, JSON-LD and sitemap helpers
  contact.ts           single source of truth for phone, email and social links
proxy.ts               locale resolution and redirects
public/                logo, brand assets, fonts, photographs
docs/                  screenshots and brand source files
```

---

## MVP scope

This is a working MVP, and it is honest about its edges.

**Working today:** full catalogue and product pages, cart, guest checkout with proforma, order status, RFQ, journal, static pages, three locales, SEO metadata and structured data, admin CRUD for products, order status management, quotes and articles.

**Deliberately not included yet:**

- **Online payment.** Checkout issues a proforma and the buyer pays by bank transfer. Adding a gateway means one server action and one order status transition.
- **Image uploads.** Product art is SVG drawings committed with the code. A real photo pipeline needs R2 uploads plus resizing.
- **Customer accounts.** Checkout is guest-only by design; order lookup is by order number.
- **Multi-user admin.** One shared password, no roles or audit trail. Fine for a small team, not for a warehouse.
- **Article editor.** Articles are edited through the admin form; there is no rich-text composer.
- **Rate limiting and abuse protection.** Put the deployment behind Cloudflare WAF rules before exposing the RFQ and newsletter forms.

---

## A note on the content

The catalogue in `lib/seed.ts` is realistic sample data: real part families, plausible dimensions and manufacturer names, used to demonstrate filtering, specifications and pricing tiers. Replace it with your own stock, prices and photography before selling. Manufacturer names and logos belong to their owners.

---

<div dir="rtl">

## خلاصه فارسی

**khaleq** یک فروشگاه اینترنتی کامل برای قطعات صنعتی است: بلبرینگ، انتقال قدرت، پنوماتیک و هیدرولیک، سنسور و ابزار دقیق، برق صنعتی، ابزار برش، پیچ و مهره و الکتروموتور.

- کاتالوگ با فیلتر دسته‌بندی، برند و قیمت، مرتب‌سازی و صفحه‌بندی؛ هر کالا با کد فنی، موجودی، زمان تأمین، حداقل سفارش و نقشه فنی
- سبد خرید و تسویه مهمان با پیش‌فاکتور و پیگیری سفارش با شماره سفارش
- استعلام قیمت برای اقلام عمده، با شماره پیگیری و مدیریت در پنل
- سه زبان فارسی، انگلیسی و عربی با آدرس مستقل، تگ `hreflang`، نقشه سایت و داده ساختاریافته برای گوگل
- پنل مدیریت کامل: افزودن و ویرایش کالا، تغییر وضعیت سفارش، مشاهده استعلام‌ها و مدیریت مقالات
- بدون وردپرس، بدون cPanel: کل سایت روی Cloudflare اجرا می‌شود و کد آن در همین مخزن است

راه‌اندازی: `bun install` سپس `bun run dev`. برای محیط واقعی، `ADMIN_PASSWORD` و `ADMIN_SECRET` را تنظیم کنید.

**کلیه حقوق این محصول متعلق به خالق صالحی است.**

</div>
