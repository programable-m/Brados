# Drivus — Premium Car Rental in Tangier, Morocco

A rebuilt, production-oriented version of the Drivit/Drivus car rental
project: a premium multilingual frontend (EN/FR/AR, full RTL support) and a
real Express API with server-side availability checks, double-booking
prevention and price calculation.

## Stack

- **Frontend:** static HTML5 / CSS3 / vanilla JS (no build step, no framework)
- **Backend:** Node.js + Express
- **Data:** JSON file store (`server/data/*.json`) behind a single
  `server/utils/store.js` module — swap this one file for Mongoose/MongoDB
  later without touching any controller
- **Auth (admin only):** JWT via `jsonwebtoken`
- **Security:** Helmet, CORS allow-list, in-memory rate limiting on
  `/api/bookings` and `/api/contact`, `.env`-based secrets

## Project structure

```
/
├── index.html, inventory.html, vehicle.html,
│   services.html, about.html, contact.html
├── assets/images/          ← move your existing car photos here
├── css/style.css           ← tokens, reset, typography
├── css/components.css      ← nav, hero carousel, booking, cards, forms, footer
├── css/responsive.css      ← breakpoints (320→1920) + RTL rules
├── js/i18n.js               ← EN/FR/AR dictionary + apply engine
├── js/api.js                 ← single fetch wrapper for the backend
├── js/app.js                  ← nav, mobile menu, hero carousel, toasts
├── js/booking.js               ← booking widget validation
├── js/fleet.js                  ← fleet grid rendering (index + inventory)
├── js/vehicle.js                 ← vehicle details page
├── js/contact.js                  ← contact form validation + submit
├── server/
│   ├── server.js            ← Express app entry
│   ├── routes/               ← one file per resource
│   ├── controllers/           ← request handlers
│   ├── middleware/             ← validate, auth, rateLimiter, errorHandler
│   ├── utils/                    ← store.js, pricing.js, availability.js
│   └── data/                      ← cars.json, bookings.json, contacts.json
├── package.json
├── .env.example
└── .gitignore
```

## Run the frontend

The frontend is fully static. Any static server works, e.g.:

```bash
npx serve .
# or
python3 -m http.server 5500
```

Then open `http://localhost:5500/index.html`.

By default `js/api.js` points at `http://localhost:4000/api` on localhost,
and at `/api` in production (i.e. it expects the backend to be reachable at
`/api` on the same domain, or you can set `window.DRIVUS_API_BASE` before
`api.js` loads to point anywhere else).

## Run the backend

```bash
cp .env.example .env      # then fill in ADMIN_EMAIL / ADMIN_PASSWORD / JWT_SECRET
npm install
npm run dev                # or: npm start
```

The API listens on `http://localhost:4000` (see `PORT` in `.env`).

Health check: `GET http://localhost:4000/api/health`

## API endpoints

```
GET    /api/cars                     list fleet (supports ?category=, ?pickup=, ?dropoff=)
GET    /api/cars/:id                 single vehicle
POST   /api/availability             { pickup, dropoff, carId? } → availability
POST   /api/bookings                 create a booking (server validates + prices it)
GET    /api/bookings/:id             fetch a booking
POST   /api/contact                  contact form submission

POST   /api/auth/login               { email, password } → { token }
GET    /api/admin/bookings           [JWT] list all bookings
PATCH  /api/admin/bookings/:id       [JWT] { status: pending|confirmed|cancelled|completed }
POST   /api/admin/cars               [JWT] create a vehicle
PATCH  /api/admin/cars/:id           [JWT] update a vehicle
DELETE /api/admin/cars/:id           [JWT] remove a vehicle
```

Admin endpoints require `Authorization: Bearer <token>` from `/api/auth/login`.

### Why availability and price are never trusted from the client

`server/utils/availability.js` checks real date-range overlap against every
non-cancelled booking for a car before `POST /api/bookings` is allowed to
succeed — two customers can never be confirmed for overlapping dates on the
same car. `server/utils/pricing.js` always recomputes
`dailyRate × rentalDays (+ extras)` server-side; any `totalPrice` the client
sends is ignored. No booking is ever shown as "confirmed" unless the server
actually persisted it (status starts as `pending`).

## Environment variables

| Variable         | Purpose                                              |
|-------------------|-------------------------------------------------------|
| `PORT`            | API port (default 4000)                               |
| `CORS_ORIGIN`     | Comma-separated list of allowed browser origins        |
| `ADMIN_EMAIL`     | Login used by `POST /api/auth/login`                    |
| `ADMIN_PASSWORD`  | Login password (change from the example immediately)     |
| `JWT_SECRET`      | Long random string used to sign admin tokens               |

Never commit `.env` — it's in `.gitignore`. Only `.env.example` (no real
secrets) is committed.

## What still needs external configuration

- **Car photos:** the six seeded vehicles (`server/data/cars.json`) reference
  filenames under `assets/images/` (e.g. `car-tiguan.jpg`). Move your actual
  fleet photos into that folder using those filenames, or update the `images`
  arrays in `cars.json`.
- **Hero images:** the 5 hero slides use hot-linked Unsplash photos so the
  carousel works out of the box. Replace the `src` URLs in `index.html` with
  your own photography whenever you have it — the markup and Ken Burns
  effect don't need to change.
- **Database:** ships with a JSON-file store so the API runs with zero
  external setup. For multi-instance / production-scale deployment, swap
  `server/utils/store.js` for Mongoose + MongoDB (every controller only calls
  `store.read()` / `store.write()`, so this is a contained change).
- **Email/SMS on contact + booking:** `POST /api/contact` and
  `POST /api/bookings` persist to disk but do not send an email/SMS
  notification yet — wire a provider (Resend, SendGrid, Twilio, etc.) inside
  `server/controllers/contactController.js` / `bookingsController.js`.
- **Payments:** intentionally not implemented. The architecture (a `pricing`
  module returning a structured breakdown, and a `status` field on each
  booking) is ready for a payment step to be inserted between `pending` and
  `confirmed` later.
- **Admin dashboard UI:** the admin **API** is complete and JWT-protected,
  but there is no dashboard page yet — only the endpoints. A simple
  `admin.html` can be added later that calls `/api/auth/login` then the
  `/api/admin/*` endpoints.
- **Deployment:** set `window.DRIVUS_API_BASE` (or edit the default in
  `js/api.js`) to your deployed API URL, and set `CORS_ORIGIN` on the backend
  to your deployed frontend URL.

## Notes on this rebuild

- Removed: the duplicate `<script src="js/app.js">` include that was loading
  the script twice on the original homepage.
- Removed: any PDF/brochure references — none exist anywhere in this build.
- i18n is a real dictionary-based system (`js/i18n.js`), not machine
  translation — every string in nav, hero, booking, fleet, vehicle details,
  services, about, contact, footer, and all validation/error/success
  messages is translated for `en`, `fr`, and `ar`, with `<html lang dir>`
  switching automatically (`rtl` for Arabic).
- No fake confirmations: the booking flow shows a real "pending" booking
  only after the server has verified availability and computed price; the
  contact form only shows success after the server has accepted the
  submission.
