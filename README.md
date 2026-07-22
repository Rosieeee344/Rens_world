# PLACEHOLDER_BUSINESS_NAME — WhatsApp Storefront

A responsive product storefront for a small business selling bags, dresses, and hygiene products.
Customers browse products, add items to their cart, and check out by sending a pre-filled order directly to WhatsApp — no payment gateway required.

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Frontend    | React 19 + TypeScript + Tailwind CSS v4 |
| Build tool  | Vite                                |
| Database    | Supabase (Postgres)                 |
| Storage     | Supabase Storage                    |
| Deployment  | Vercel or Netlify                   |

---

## Prerequisites

- **Node.js** ≥ 18 and **npm** ≥ 9
- A free [Supabase](https://supabase.com) account
- A WhatsApp number in international format (e.g. `233XXXXXXXXX` for Ghana)

---

## Local Development Setup

### 1. Clone the repository

```bash
git clone git@github.com:Rosieeee344/Rens_world.git
cd "Rens_world"
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example file and fill in your real values:

```bash
cp .env.example .env
```

Open `.env` and replace the placeholders:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_WHATSAPP_NUMBER=233XXXXXXXXX
```

> **Important:** `.env` is listed in `.gitignore` and will never be committed.
> Never share or commit your real `VITE_SUPABASE_ANON_KEY`.

### 4. Set up Supabase

#### a) Create a Supabase project

1. Go to [supabase.com](https://supabase.com) → New project.
2. Copy your **Project URL** and **anon public key** from **Settings → API** into `.env`.

#### b) Run the database migration

Open your Supabase project → **SQL Editor** → paste and run the contents of:

```
supabase/migrations/20240101000000_create_products.sql
```

This creates:
- `public.category` enum (`bags`, `dresses`, `hygiene`)
- `public.products` table with all required columns
- RLS policy: **public read-only** (no unauthenticated writes)
- `product-images` storage bucket (public)
- Optional sample seed data (6 products)

#### c) Upload product images (optional)

1. Supabase Dashboard → **Storage** → `product-images` bucket.
2. Upload your images.
3. Copy each image's **public URL** and update the matching row in the `products` table (`image_url` column).

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## Project Structure

```
src/
├── components/
│   ├── CategoryFilter.tsx   # All / Bags / Dresses / Hygiene tab bar
│   ├── Navbar.tsx           # Top navigation with cart icon + badge
│   ├── ProductCard.tsx      # Individual product card (image, name, price, CTA)
│   ├── ProductGrid.tsx      # Fetches products from Supabase, renders grid
│   ├── ProductModal.tsx     # Full-detail modal with size selector
│   ├── CartDrawer.tsx       # Slide-in cart with quantity controls
│   └── CheckoutButton.tsx   # Builds wa.me URL and redirects to WhatsApp
├── context/
│   └── CartContext.tsx      # Cart state (useReducer + localStorage)
├── lib/
│   ├── database.types.ts    # TypeScript types for the Supabase schema
│   ├── supabase.ts          # Supabase client singleton
│   └── whatsapp.ts          # buildWhatsAppUrl() utility
├── App.tsx
├── main.tsx
└── index.css
supabase/
└── migrations/
    └── 20240101000000_create_products.sql
```

---

## Environment Variables Reference

| Variable                | Required | Description                                         |
|-------------------------|----------|-----------------------------------------------------|
| `VITE_SUPABASE_URL`     | ✅        | Your Supabase project URL                           |
| `VITE_SUPABASE_ANON_KEY`| ✅        | Public anon key (safe to expose to the browser)     |
| `VITE_WHATSAPP_NUMBER`  | ✅        | WhatsApp number in international format (no `+`)    |

All variables must be prefixed with `VITE_` to be exposed by Vite.

---

## WhatsApp Checkout Flow

1. Customer adds items to cart (persisted in `localStorage`).
2. Cart drawer shows item list, quantities, and running total.
3. Clicking **Checkout via WhatsApp** opens:
   ```
   https://wa.me/PLACEHOLDER_WHATSAPP_NUMBER?text=<url-encoded message>
   ```
4. The pre-filled message looks like:
   ```
   Hi! I'd like to order:
   - Classic Tote Bag x1 — GHS 45.00
   - Floral Midi Dress (M) x2 — GHS 170.00
   Total: GHS 215.00
   ```
5. Cart is cleared after the redirect.

---

## Deployment

### Vercel

```bash
npm install -g vercel
vercel
```

Add the three environment variables in **Vercel → Project → Settings → Environment Variables**.

### Netlify

```bash
npm run build
# drag-drop the dist/ folder to Netlify, or use netlify-cli
```

Add the three environment variables in **Netlify → Site → Environment variables**.

---

## Adding Products

Products are managed directly in Supabase:

1. **Supabase Dashboard → Table Editor → products**
2. Insert a new row with:
   - `name` — product name
   - `category` — one of `bags`, `dresses`, `hygiene`
   - `price` — numeric price in GHS
   - `description` — full product description
   - `image_url` — public URL from Supabase Storage (or any CDN)
   - `sizes` — JSON array like `["S","M","L","XL"]`, or leave null
   - `in_stock` — `true` / `false`

---

## Customisation Checklist

- [ ] Replace `PLACEHOLDER_BUSINESS_NAME` in `Navbar.tsx`, `App.tsx` footer, and `index.html` `<title>`.
- [ ] Replace `PLACEHOLDER_LOGO_URL` in `Navbar.tsx` (uncomment the `<img>` line) if you have a logo.
- [ ] Set real values in `.env` (Supabase credentials + WhatsApp number).
- [ ] Run the SQL migration in your Supabase project.
- [ ] Upload product images and update `image_url` values.
- [ ] Update `PLACEHOLDER_GITHUB_REPO_URL` in the remote origin if it has changed.

---

## License

MIT
