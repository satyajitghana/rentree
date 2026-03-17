<p align="center">
  <img src="public/logo.png" width="80" height="80" alt="rentree logo" />
</p>

<h1 align="center">rentree</h1>

<p align="center">
  <strong>From soil to your doorstep.</strong><br />
  Rent a farm plot or a tree. Watch it grow. Get organic produce delivered.
</p>

<p align="center">
  <a href="https://rentree-now.vercel.app">Live Demo</a>
</p>

![rentree OG](public/og.png)

## What is rentree?

Rentree connects consumers with organic farms across India. Instead of buying produce from a store, you rent a farm plot or adopt a fruit tree. Your farmer grows your food, sends you photo updates as it grows, and ships it to your door when it's ready.

- **Rent a plot** -- Reserve a section of farmland for a season. Get tomatoes, herbs, rice, or whatever grows.
- **Adopt a tree** -- Rent an apple tree, orange tree, or mango tree. Get the entire harvest delivered.
- **Track growth** -- Real photo updates from your farmer. Watch your crops go from seed to harvest.
- **QR provenance** -- Every tree gets a QR code. Scan it to trace the full journey from planting to your plate.

## Tech Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui (radix-nova)
- **Database**: Supabase PostgreSQL + Drizzle ORM
- **Animation**: motion/react
- **Icons**: Phosphor Icons (filled), Lucide React (structural)
- **Fonts**: Fraunces (display), Geist (body)

## Getting Started

```bash
# Clone the repo
git clone https://github.com/your-org/rentree.git
cd rentree

# Install dependencies
pnpm install

# Set up environment
cp .env.example .env
# Edit .env with your Supabase DATABASE_URL

# Push schema to database
pnpm drizzle-kit push

# Start dev server
pnpm dev

# Seed the database (visit in browser or curl)
curl http://localhost:3000/api/seed
```

## Project Structure

```
app/
  (marketing)/     Landing page, About, How It Works
  (auth)/          Login (dummy auth)
  (app)/app/       Consumer dashboard, farms, shop, reservations
  (app)/app/farmer Farmer dashboard, farm management, crop updates
  trace/[code]/    Public QR provenance page
  api/             REST API routes
components/
  marketing/       Landing page sections
  app/             Sidebar, header, navigation
  farms/           Farm cards, filters, gallery
  reservations/    Reservation cards, timeline, dialogs
  farmer/          Farm forms, crop update forms
  shop/            Product cards, cart, checkout
  shared/          Reusable components
lib/
  db/              Schema, queries, seed data
  cart.ts          Client-side cart (localStorage)
  unsplash.ts      Curated image URLs
```

## License

MIT
