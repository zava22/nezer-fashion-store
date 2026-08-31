# NEZÉR Fashion Store

## Run locally on Replit

The project uses the existing React/Vite frontend and Express/Mongoose backend.

1. Add the server environment variables listed below.
2. Start the `Start application` workflow. It serves the Vite app on port 5000 and starts the API on port 5001.
3. For separate terminals, use `npm run dev` for the frontend and `cd backend && npm start` for the backend.

## Required environment variables

Set these as Replit Secrets or environment variables; never place them in frontend files:

- `MONGODB_URI` — MongoDB Atlas connection string.
- `JWT_SECRET` — a long random value used to sign session cookies.
- `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASSWORD` — SMTP credentials for verification email delivery.
- `EMAIL_FROM` — optional sender address; defaults to `EMAIL_USER`.
- `TELEGRAM_BOT_TOKEN` — Telegram bot token, server-only.
- `TELEGRAM_CHAT_ID` — destination chat/channel ID, server-only.
- `FRONTEND_URL` — optional when using a separate frontend origin.

`SESSION_SECRET` may remain configured for the workspace, but the application currently signs its own JWT session cookie with `JWT_SECRET`.

## Data and security

MongoDB is the source of truth for users, products, and orders. Authenticated sessions use an HTTP-only `nezer_session` cookie. Product and order admin routes are protected by the backend role check. Order totals are recalculated from MongoDB product prices; the browser cannot set the price.

## Models

- `User`: profile, phone, Telegram username, password hash, verification state, role.
- `Product`: catalog details, images, sizes, stock, category, New Arrival and Best Seller flags.
- `Order`: customer snapshot, validated line items, total, status, and Telegram delivery state.

## Main flows

- Registration sends a six-digit email verification code with a 15-minute expiry.
- Login restores from `/api/auth/me` after refresh; no auth token is stored in localStorage.
- Carts are available only to authenticated users and are namespaced per account for lightweight client persistence.
- Checkout posts product IDs, sizes, colors, and quantities. The server validates stock/prices, saves the order, decrements inventory, and sends the order to Telegram.
- The header language switcher supports Russian (`RU`) and Uzbek (`UZ`) and persists the selection.