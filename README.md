# OpenAisle API

REST API for [OpenAisle](https://github.com/webdev2026org/Automate), an accessibility-first e-commerce store. Node.js, Express 5 and MongoDB.

## Highlights

- **Layered structure:** routes → middleware → controllers → services → models. Controllers only handle HTTP; business rules live in services.
- **Auth:** passwords hashed with bcrypt, JWT sessions, rate-limited login and register. Sign-ups are always normal users; admins come from the seed script.
- **Permission-based access:** routes ask "can this role do `product:create`?", not "is this an admin?". The frontend uses the same permission map.
- **Validation at the edge:** every body, query and URL param is checked with Zod before it reaches a controller, and errors come back per field.
- **Orders built from database prices:** the client sends only product ids and quantities. The server recalculates prices, delivery and promo discounts, reserves stock atomically (no overselling the last unit), and stores a snapshot of what was bought.
- **One error format:** `{ message, details? }` from a single error handler. Express 5 forwards errors from async handlers automatically.
- **Image uploads:** admin-only, JPG/PNG/WebP up to 2 MB, checked by type *and* file signature, saved under a random name. Stored on Cloudinary in production (resized, served from a CDN) or in a local `uploads/` folder in development.
- **Hardening:** helmet headers, CORS allow-list, JSON size limit, regex input escaped in search.

## Endpoints

| Method | Path | Access |
|---|---|---|
| POST | `/api/auth/register` · `/api/auth/login` | Public (rate limited) |
| GET | `/api/auth/me` | Logged in |
| GET | `/api/products` (q, category, brand, minRating, maxPrice, inStock, sort, page, limit) | Public |
| GET | `/api/products/facets` · `/api/products/:id` | Public |
| POST · PUT · DELETE | `/api/products` · `/api/products/:id` | Admin |
| POST | `/api/promos/check` | Public |
| POST | `/api/orders` | Logged in |
| GET | `/api/orders/me` · `/api/orders/:id` (own orders) | Logged in |
| GET · PATCH | `/api/orders` · `/api/orders/:id/status` | Admin |
| POST | `/api/uploads/product-image` (multipart, field `image`) | Admin |
| PATCH | `/api/users/me` · `/api/users/me/preferences` | Logged in |
| GET · PATCH | `/api/users` · `/api/users/:id/role` | Admin |

## Project structure

```
src/
├── config/        env (validated on startup), db
├── constants/     permissions, catalogue options, promo codes
├── models/        User, Product, Order
├── validators/    Zod schemas per route
├── middleware/    authenticate, requirePermission, validate, error handler
├── services/      business logic (auth, products, orders, users, pricing)
├── controllers/   thin HTTP handlers
├── routes/        URL → middleware chain → controller
├── app.js         Express app
└── server.js      connects to MongoDB and starts listening
scripts/seed.js    demo products + admin and shopper accounts
tests/             Vitest + Supertest
```

## Run locally

```bash
npm install
cp .env.example .env     # set MONGO_URI, JWT_SECRET, CLIENT_ORIGIN
npm run seed             # demo products + logins (add -- --reset to wipe first)
npm run dev              # http://localhost:5000
npm test
```

Seeded logins: `admin@openaisle.dev` / `Admin@12345` and `shopper@openaisle.dev` / `Shopper@12345`.

## Deploy (Render)

Build command `npm install`, start command `npm start`. Set `MONGO_URI`, `JWT_SECRET`, `CLIENT_ORIGIN` (your Vercel URL) and the three `CLOUDINARY_*` variables. Render's disk is wiped on every deploy, so production uploads must go to Cloudinary.
