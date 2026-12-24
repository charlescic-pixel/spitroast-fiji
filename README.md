# Spitroast Fiji: website & kitchen dashboard

The website and order dashboard for **Spitroast Fiji**, a family-run spit-roast pork business in Lami, Suva. Built from the Sorrel restaurant starter by Profit Studio.

**Live site: [spitroast-fiji.vercel.app](https://spitroast-fiji.vercel.app)** (Demo Mode, hosted on Vercel; it redeploys automatically whenever `main` is pushed to GitHub).

**Business details:** 1a Lami Town, Lami, Fiji · phone 918-5157 · open 10:00-16:00 every day · prices in FJD.

## What the site has

- **Home page:** hero with a rotating ring of menu names around a photo slideshow (up to 10 photos from the gallery), the menu, our story, and a "Find us" section with hours and location.
- **Menu:** whole-pig packages in two groups ("We provide pork & roasting" and "Customer provides their own pork"), plus sides and drinks. Pig packages show early-booking prices (30-59 days ahead save 5%, 60-89 days 10%, 90+ days 15%) in a table that slides sideways on a phone. A dish switched off shows an "Unavailable" label.
- **Ordering:** cart, pickup or delivery, choice of booking window for pig packages, opening-hours checks, and prices always worked out on the server.
- **Gallery** (`/gallery`): photos of past orders, on their own page.
- **Journal** (`/journal`): a list of stories with a photo, date and short blurb. Each one opens its own page. The first is **People** (`/journal/people`), about co-owner and exec chef Leon Cokanasiga.
- **Footer:** contact details and links to Facebook, Instagram and TikTok.
- **Dashboard** at `/admin`: orders, menu (including early-booking prices), categories and settings.

## Where to change things

| To change | Edit |
|---|---|
| Business name, address, phone, hours, menu, dishes, story, hero words | `lib/seed.ts` |
| Journal stories (photo, date, blurb) | `lib/journal.ts`, plus a page under `app/(site)/journal/` |
| Leon's page (name, role, photo, write-up) | `lib/owner.ts` |
| Gallery and slideshow photos | `lib/photos.ts` and `public/images/` |
| Colours and fonts | `app/globals.css`, `app/layout.tsx` |
| Social links | `components/site/site-footer.tsx` (Facebook, TikTok) and Settings in the dashboard (Instagram) |

In Demo Mode a visitor's browser remembers the sample data, so after changing `lib/seed.ts` use "clear site data" in the browser to see the change on your own machine. Visitors to the live site always get the latest.

## Still to do

- **Payment details (done, except the check below):** the site takes no payment itself. After ordering, customers are told to send the amount by M-PAiSA with their order number as the reference, and the vendor presses "Payment received · accept order" in the dashboard. The M-PAiSA number and registered name are set in `lib/payment.ts` (bank details are still empty and simply not shown). Still to check: whether Vodafone Fiji offers automatic M-PAiSA payment confirmation for websites.
- **Connect Supabase (not started; needed before the app and real orders):** create a free Supabase project (a region near Fiji, such as Sydney), run `npx supabase login` in your own terminal, then give Claude the Project ID and follow docs/SETUP.md. Supabase is the online database that makes orders reach the dashboard, protects `/admin` with a sign-in, and shares menu changes with everyone. Right now it is not connected, so Demo Mode orders stay in the customer's browser and `/admin` is open to anyone. A database update is also needed so early-booking prices save. This site is on Vercel, so the settings that docs/SETUP.md lists for Hostinger go into Vercel's Environment variables, followed by a redeploy. The free plan is enough to start (it can pause after about a week with no activity and has no automatic backups); the paid plan is about US$25 a month.
- **Alerts to the owner when an order comes in:** once Supabase is connected, send Leon an automatic text for each new order (order number, items, total), then add app notifications once the store app exists. Until Supabase is live, consider a "call 918-5157 to order" notice, because demo orders reach nobody.
- **Order-received texts:** done so far is a "Text customer: order received" button in the dashboard, which opens your phone's messages with the note ready to send (free, manual). Still to do: **automatic texts** the moment an order is accepted and **WhatsApp** messages. These need Supabase connected and a text-message service (ask Vodafone Fiji about a business text service, or look at Twilio), plus a secret key kept on the server.
- **Contact email** is still a placeholder (`hello@example.com`), and the directions link points to Facebook instead of Google Maps.
- **Journal text** for Leon's page, and a larger original of his photo and the Our Story photo.
- **Make it an app:** a real app in the App Store (iPhone) and Google Play, built by wrapping this website. Steps: connect Supabase first so orders work, create the Apple Developer (about US$99 a year) and Google Play (US$25 once) accounts, add a privacy policy page, make the icon and store screenshots, add a native feature such as order notifications (Apple can reject a plain website in a box), then build and submit.
- Own web address, privacy and terms pages, FAQ and event enquiry form.

## Running it on your computer

Install [Node.js 22](https://nodejs.org), then:

```bash
npm install
npm run dev
```

Open http://localhost:3000 for the website and http://localhost:3000/admin for the demo dashboard.

## About the starter

The rest of this file describes the Sorrel starter this site is built from: the two modes, connecting Supabase for real orders, and how the security works. The Hostinger steps apply only if you host there; this site is on Vercel.

It runs in two modes:

| | Demo Mode (default) | Production Mode |
|---|---|---|
| Needs | Nothing | A Supabase project (the free plan works) |
| Menu & settings | Sample data | Your database, edited in the dashboard |
| Orders | Saved in the visitor's browser only, clearly labelled, never sent | Saved securely, priced on the server |
| Dashboard | Open demo, changes stay in that browser | Staff login required |

The mode switches automatically when the Supabase environment variables are present.

---

## The Profit Studio workflow

1. **Get the starter**: copy this repository to your own GitHub account.
2. **Deploy on Hostinger without Supabase**: your site is online in Demo Mode within minutes.
3. **Customise with Claude Desktop**: your name, photos, colours and words.
4. **Connect Supabase**: real orders and a private, password-protected dashboard.
5. **Configure your restaurant and test your first order.**

## Step 1: Get the starter

Click **Use this template → Create a new repository** at the top of this page (or **Code → Download ZIP**). Your copy can be private; it works either way.

To run it on your own computer (optional), install [Node.js 22](https://nodejs.org), then:

```bash
npm install
npm run dev
```

Open http://localhost:3000 for the website and http://localhost:3000/admin for the demo dashboard.

## Step 2: Deploy on Hostinger (no database yet)

Sorrel is a Next.js app, so it needs a **Node.js Web App** on Hostinger (not static hosting).

1. In hPanel, go to **Websites → Create site → Web App**.
2. Choose your domain, or use a temporary domain for now.
3. Select **Import Git Repository**, authorize GitHub and select your copy of Sorrel.
4. Review the settings Hostinger detects: it normally recognises Next.js and fills them in for you.
5. Don't add any environment variables yet. Deploy.

Settings not detected? Choose the Next.js preset with Node.js 22, the build command `npm run build` and the start command `npm run start`.

You get the full website and the demo dashboard at `/admin`. Demo orders and dashboard edits stay in each visitor's own browser and are never sent anywhere; the site says so clearly.

## Step 3: Customise with Claude Desktop

Open your project folder in [Claude Desktop](https://claude.ai/download)'s **Code** tab and describe what you want, for example:

- *"Change the restaurant name to Harbour Kitchen and use a deep green accent colour."*
- *"Replace the sample dishes with my menu from this list…"*
- *"Rewrite the story section for a family-run Italian trattoria."*

Push the changes to GitHub and Hostinger redeploys. Useful places to know:

- `lib/seed.ts`: the sample restaurant (name, hours, story, dishes). It is also what **Import sample menu** copies into your database later.
- `app/globals.css`: colours and type tokens
- `app/layout.tsx`: fonts and page title
- `public/images/`: dish and interior photos (square, top-down dish photos look best)

Once Supabase is connected (step 4), most of this content is edited from the dashboard instead.

## Step 4: Connect Supabase (Production Mode)

Claude does the technical setup with the Supabase CLI pinned in this project (`npx supabase`, no global install, no Docker). Full details: [docs/SETUP.md](docs/SETUP.md).

1. Create a new, empty project at [supabase.com](https://supabase.com) (the free plan works) and copy its **Project ID** from **Project Settings → General**.
2. Open this folder in Claude Desktop's **Code** tab and ask Claude to connect Supabase with that Project ID, following `docs/SETUP.md`. Claude links the project and asks you to confirm its name, checks the migration history, shows a dry run and applies `supabase/migrations`: the tables, security rules (Row Level Security), the order function and the `dish-images` storage bucket.
3. When Claude asks, run these two yourself in your own terminal, because they need your browser or a password:

   ```bash
   npx supabase login    # once; opens your browser
   npm run setup         # creates your owner account in a hidden prompt
   ```

   `npm run setup` skips what's already done, creates your owner account (email and a password of at least 10 characters, never saved), checks that public sign-ups are off, and prints the values for Hostinger. `npm run setup -- --check` only reports and changes nothing.

4. In Hostinger, open your Web App's **Environment variables** and add:

   | Variable | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | your Project URL (`npm run setup` prints it) |
   | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | the publishable key (`sb_publishable_…`; printed too) |
   | `SUPABASE_SECRET_KEY` | the secret key (`sb_secret_…`), copied from Supabase → **Project Settings → API Keys**. Server only; never share it or put it in code |
   | `TRUSTED_PROXY` | `hostinger` (see [Order rate limiting behind a proxy](#order-rate-limiting-behind-a-proxy)) |
   | `NEXT_PUBLIC_SITE_URL` | your website's address, e.g. `https://harbourkitchen.ie` |

5. **Redeploy** (rebuild). Public values are built into the site, so rebuild after changing any of them.
   - *"Could not load the menu from Supabase"*: a key is wrong or the database step didn't finish (`npm run setup -- --check` tells you). The site never falls back to sample data in Production Mode.
   - *"Environment variables need fixing"*: only one of the two public Supabase values is set (which would otherwise quietly build the demo site), or a secret key was given a `NEXT_PUBLIC_` name.
6. Go to `/admin`, sign in, and click **Import sample menu**, or start from an empty menu.
7. While signed in, open `/admin/connection-check`. `address` should match what a "what is my IP" website shows for your connection (check from your phone on mobile data too). If it can't be established, see [Order rate limiting behind a proxy](#order-rate-limiting-behind-a-proxy).

No CLI? [docs/SETUP.md](docs/SETUP.md#without-the-cli-fallback) has the same setup by hand in the SQL Editor.

## Step 5: Configure your restaurant and test

- [ ] Settings → restaurant name, address, phone, email, map link
- [ ] Settings → opening hours and **timezone**. Customers can order "as soon as possible" while you're open, and pre-order for later the same day before you open. Outside those times, checkout is closed.
- [ ] Settings → pickup and/or delivery, delivery fee and minimum
- [ ] Menu → your dishes, prices, allergens and photos
- [ ] Menu → choose which dishes appear in the homepage showcase
- [ ] Place a test order, then move it through the statuses in **Orders**

Started on a temporary domain? Connect your own domain to the Web App in Hostinger, then change `NEXT_PUBLIC_SITE_URL` to the new address and redeploy.

---

## How it works

**Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, shadcn/ui (Base UI), GSAP, Supabase.

```
app/(site)/          storefront: home and checkout
app/admin/(panel)/   dashboard: overview, orders, menu, settings
app/admin/login/     staff sign-in (Production Mode)
app/actions/         placeOrder server action
app/admin/actions.ts dashboard server actions (each re-checks admin access)
components/ui/       shadcn components + dish-orbit-carousel (the showcase)
components/site/     storefront sections
components/admin/    dashboard components
lib/                 domain logic: pricing, validation, hours, order status, client IP
lib/data/            database reads (cached storefront data)
lib/admin/           dashboard backends: demo (browser) and live (Supabase)
supabase/migrations/ database schema, security rules, storage
tests/               unit tests, plus security tests against a real Supabase project
```

**Ordering security**

- The browser sends only dish ids, quantities and contact details. The server re-reads the current menu, rejects unavailable or unknown dishes, applies the delivery minimum and fee, checks opening hours and the requested time, and computes every total itself (`lib/pricing.ts`, `lib/hours.ts`).
- If a price changed while the customer was on the checkout page, the order is refused and the page shows the new total. A different amount is never charged silently.
- The order and its lines are written in one transaction by a database function only the server key can call (`place_order`). It also checks the lines add up.
- Duplicate protection: each checkout carries a one-time key, so a double tap or a retry after a lost connection returns the same order instead of creating a second one.
- Abuse prevention: a honeypot field, a minimum form-fill time, and rate limits enforced inside the database (8 orders per connection and 60 orders site-wide per 10 minutes), so they hold even with several servers. IP addresses are stored only as salted hashes; the salt is your Secret key unless you set the optional `ORDER_IP_SALT` (any long random string). Adjust the limits at the top of `app/actions/orders.ts`.

**Order rate limiting behind a proxy**

Anyone can send a fake `X-Forwarded-For` header, so the app never trusts it by default (`lib/client-ip.ts`). Each proxy *appends* the address that connected to it, so only entries at the end of the header, added by proxies you control, are reliable.

- **Hostinger:** set `TRUSTED_PROXY=hostinger`. Per Hostinger's documentation ([Hostinger CDN: visitor IP addresses](https://www.hostinger.com/support/?p=18718)), Hostinger CDN appends the address that connected to it as the **last** `X-Forwarded-For` entry, earlier entries can't be trusted, and Node.js apps must read the header themselves. The app uses that last entry and ignores `X-Real-IP`, `CF-Connecting-IP` and every earlier entry. Keep Hostinger CDN switched on for the site.
- **Another host:** set `TRUSTED_PROXY` to the number of proxies you run that each append to `X-Forwarded-For` (usually `1`).
- **Not set, or the address can't be established:** the per-connection limit is skipped for that order (and the server logs a warning) rather than putting every customer in one shared bucket, which would block real customers. The site-wide limit and duplicate protection still apply.
- IPv6 visitors are limited per /64 network, because one household or attacker typically controls a whole /64. IPv4 addresses are limited individually; 8 orders per 10 minutes leaves room for an office or family on one connection.
- Putting Cloudflare or another proxy in front of Hostinger changes which entry is the visitor: the last entry would then be Cloudflare's. Re-check `/admin/connection-check` after any change to your DNS or proxy setup.

**Dashboard security**

- `proxy.ts` redirects signed-out visitors away from `/admin`.
- Every dashboard server action verifies the signed-in user is listed in `admins`.
- Row Level Security enforces the same rule in the database, including for image uploads, so a bug in the app still can't let a non-admin write. Visitors can read only the menu and public settings; orders are visible to admins only.
- Staff can change an order's **status** and nothing else (no totals, no customer details), and the database itself only allows the kitchen workflow: new → accepted → preparing → ready → completed, or cancelled before completion.
- Uploaded photos are checked to really be JPG, PNG, WebP or AVIF images, and replaced or deleted dish photos are removed from storage.
- The secret key is only read by server code (`lib/supabase/admin.ts` imports `server-only`).
- A real restaurant site can't be shown inside another website's frame, and its dashboard can't be framed at all.

**The showcase** (`components/ui/dish-orbit-carousel.tsx`) pins and follows the page scroll on large screens with motion enabled, and becomes a swipe/tap carousel on phones, tablets and with reduced motion. The scroll section is finite (no looping or scroll-jacking) and has a "Skip to full menu" link. It works with any number of dishes the owner selects.

## Public demo deployments

The live demo above is this repository deployed with one environment variable, `PUBLIC_DEMO_MODE=true`, and nothing else. That setting:

- refuses to build if any Supabase variable is present, so a public demo can never be connected to a database;
- lets the site be shown inside the Profit Studio showcase (`https://profitstudio.app`) and nowhere else.

You don't need it for your own restaurant.

## Scripts

```bash
npm run dev        # development server
npm run build      # production build
npm run start      # serve the production build
npm run setup      # connect Supabase: database, owner account, values for Hostinger (docs/SETUP.md)
npm run lint
npm run typecheck
npm test           # unit tests (no database needed)
npm run test:supabase  # security tests against a real Supabase project (see below)
```

### Security tests against Supabase

`npm run test:supabase` signs in as a visitor, a normal user and an admin and checks what each can and can't do: reading orders, changing the menu, uploading images, signing up, making themselves an admin, skipping order statuses, duplicate orders and the rate limits. Run it against a **separate test project**, never your live restaurant. It needs, in `.env.local`:

```bash
SORREL_TEST_ADMIN_EMAIL=...        # a user listed in the admins table
SORREL_TEST_ADMIN_PASSWORD=...
SORREL_TEST_NONADMIN_EMAIL=...     # a user who is NOT an admin
SORREL_TEST_NONADMIN_PASSWORD=...
```

It creates a few synthetic orders and one image and deletes them afterwards. These test accounts belong in your local `.env.local` only; never add `SORREL_TEST_*` variables to your hosting.

## License & credits

MIT License (see [LICENSE](LICENSE)). Built from the Sorrel starter by Profit Studio. Spitroast Fiji photos belong to the business. Typefaces: Alfa Slab One, Barlow and Great Vibes (SIL Open Font License), loaded via `next/font`.
