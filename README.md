# Jass Technology: RFID Solutions Website

React + Vite + TypeScript + Tailwind CSS storefront for Jass Technology. Version 1 is frontend-only, with realistic mock RFID product data and inquiry forms ready to connect to a backend.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

Requires Node.js 18 or newer.

## Before you publish: replace the placeholders

Open `src/data/site.ts` and update:

| Field | What to put |
| --- | --- |
| `email` | Your business email (currently `info@example.com`) |
| `phoneDisplay`, `phoneHref` | Your phone number |
| `whatsapp` | WhatsApp number, digits only, with country code |
| `hours` | Your opening hours |
| `address` / `mapQuery` | Already set to the address on your Google Business Profile |

## Product data and images

- Products live in `src/data/products.ts`. Add, edit or remove entries there.
- **Specifications are deliberately summarised.** Manufacturer figures are not invented. Add exact numbers from the official datasheet before publishing.
- **Prices are demo data.** Items with `demoPrice: null` show "Request a Quote".
- **Images are original vector illustrations** (`src/components/ProductImage.tsx`), so no third-party photo rights are involved. To use real photos, add an `image` field to products and render it in `ProductCard` and `ProductDetail`. Use only photos you have the right to use (your own, or supplied by the manufacturer or distributor).

## Forms

Quote, contact and product inquiry forms validate on the client. `src/lib/api.ts` currently saves submissions to `localStorage` only, so nothing reaches you yet. Before going live, replace `submitInquiry` with one of:
- a form service (e.g. Formspree), or
- `POST /api/inquiries` on an Express + PostgreSQL service (the planned admin phase).

## Deploy

The site is static. Good free hosts: Cloudflare Pages, Netlify, Vercel.
- Build command: `npm run build`, output directory: `dist`
- Add a single-page-app fallback so deep links work (Netlify: a `_redirects` file with `/* /index.html 200`; Vercel and Cloudflare Pages handle this automatically).
- For hosts that cannot rewrite URLs, build with `VITE_ROUTER=hash npm run build`.

Then point your domain at the host and add the final URL to your Google Business Profile (Edit profile → Business information → Website).

## Structure

```
src/
  components/   Navbar, Footer, ProductCard, ProductImage, InquiryForm, ...
  context/      Compare list state
  data/         site.ts (business details), products.ts (catalog)
  lib/          api.ts (inquiry submission stub)
  pages/        Home, Products, ProductDetail, About, Contact, Quote, Compare
```

## Future phase: admin dashboard

The data layer is isolated in `src/data` and `src/lib/api.ts`, so products and inquiries can later be served from a REST API without rewriting the UI. Planned: product CRUD, image upload, categories, inquiries and quotations, and inquiry statistics.

## Not included in v1

Shopping cart and wishlist (marked optional in the brief). Product comparison is included.
