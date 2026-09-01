# NEZÉR Fashion Store

## Run locally on Replit

The project uses the existing React/Vite frontend and Express/Mongoose backend.

1. Add the server environment variables listed below.
2. Start the `Start application` workflow. It serves the Vite app on port 5000 and starts the API on port 5001.
3. For separate terminals, use `npm run dev` for the frontend and `cd backend && npm start` for the backend.

## Required environment variables

Set these as Replit Secrets or environment variables; never place them in frontend files:

- `MONGODB_URI` — MongoDB Atlas connection string.
- `JWT_SECRET` — an optional long random value used to sign session cookies; the configured `SESSION_SECRET` is used when this is omitted.
- `OTP_HASH_SECRET` — an optional long random value used to hash verification codes; `JWT_SECRET`/`SESSION_SECRET` is used when this is omitted.
- `EMAIL_USER` — the Gmail address used as the SMTP sender.
- `EMAIL_APP_PASSWORD` — a Gmail App Password used for SMTP authentication.
- `TELEGRAM_BOT_TOKEN` — the Telegram bot token used to send order notifications.
- `TELEGRAM_CHAT_ID` — destination chat/channel ID for the connected Telegram bot.
- `TELEGRAM_ADMIN_USERNAME` — optional administrator username used by the order flow.
- `FRONTEND_URL` — optional when using a separate frontend origin.

`SESSION_SECRET` may remain configured for the workspace, but the application currently signs its own JWT session cookie with `JWT_SECRET`.

## Data and security

MongoDB Atlas is the only source of truth for users, products, carts, favorites, and orders. Authenticated sessions use an HTTP-only `nezer_session` cookie. Product and order admin routes are protected by the backend role check. Order totals are recalculated from MongoDB product prices; the browser cannot set the price.

## Models

- `User`: profile, phone, Telegram username, password hash, verification state, role.
- `Product`: catalog details, images, sizes, stock, category, New Arrival and Best Seller flags.
- `Order`: customer snapshot, validated line items, total, status, and Telegram delivery state.
- `Cart`: account-owned product references, selected options, and quantities.
- `Favorite`: account-owned product references.

## Main flows

- Registration sends a cryptographically random six-digit email verification code through Gmail SMTP. Only its HMAC hash is stored in MongoDB, it expires after 10 minutes, and verification attempts/new-code requests are rate limited.
- Login restores from `/api/auth/me` after refresh; no auth token is stored in localStorage.
- Carts and favorites are available only to authenticated users and are stored in MongoDB; localStorage is not used for persistent account data.
- Checkout posts product IDs, sizes, colors, and quantities. The server validates stock/prices, saves the order, decrements inventory, and sends the order to Telegram.
- The header language switcher supports Russian (`RU`) and Uzbek (`UZ`) and persists the selection.