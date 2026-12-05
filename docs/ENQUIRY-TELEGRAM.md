# Enquiry form to Telegram: developer handover

The form is built and wired end to end. What is left is creating the bot, setting two
environment variables and testing. Nothing in the UI needs to change.

## What already exists

| Piece | File | Notes |
|---|---|---|
| Form UI, states (idle, sending, sent, error), WhatsApp fallback | `components/Enquiry.tsx` | Posts JSON to `/api/enquiry`. |
| Payload contract and validation | `lib/enquiry.ts` | `EnquiryPayload`, `parseEnquiry()`, field limits. |
| Telegram delivery and message layout | `lib/telegram.ts` | `sendTelegram()`, `telegramMessage()`. |
| API route | `app/api/enquiry/route.ts` | POST delivers, GET is a health check. Honeypot, rate limit, optional email copy. |
| CLI helpers | `scripts/telegram.mjs` | `npm run telegram:chat-id`, `npm run telegram:test`. |
| Env template | `.env.example` | Copy to `.env.local`. |

## Setup (about five minutes)

1. In Telegram open **@BotFather**, send `/newbot`, pick a name and username. Copy the token.
2. Decide where enquiries land:
   - a private chat: open the new bot and press **Start**; or
   - a group: create the group, add the bot, send any message in it.
3. Put the token in `.env.local` as `TELEGRAM_BOT_TOKEN`, then run `npm run telegram:chat-id`.
   It prints every chat the bot has seen with its id. Put the right one in `TELEGRAM_CHAT_ID`
   (group ids start with `-100`; several ids can be comma separated).
4. `npm run telegram:test` sends a test message to that chat.
5. `npm run dev`, submit the form on `http://localhost:3000/#enquiry`, check Telegram.
6. Set the same two variables in the hosting dashboard (Vercel: Project, Settings, Environment Variables)
   and redeploy.

## API contract

`POST /api/enquiry` with `Content-Type: application/json`

```json
{ "name": "Jane Doe", "channel": "+351 900 000 000", "message": "Jet to Nice on Friday.", "topic": "Private Aviation", "consent": true, "company": "" }
```

| Field | Required | Limit | Meaning |
|---|---|---|---|
| `name` | yes | 120 | Visitor's name |
| `channel` | yes | 200 | Phone, WhatsApp, Telegram handle or email |
| `message` | yes | 4000 | The request |
| `topic` | no | 120 | Service the form was opened from |
| `consent` | yes | `true` | Privacy consent checkbox |
| `company` | no | | Honeypot; any value means the request is dropped silently |

Responses

| Status | Body | When |
|---|---|---|
| 200 | `{ "ok": true, "delivered": ["telegram"] }` | Delivered. `delivered: []` means demo mode (nothing configured, logged only). |
| 400 | `{ "error": "Invalid request." }` | Body is not JSON |
| 422 | `{ "error": "..." }` | Missing field or consent not given |
| 429 | `{ "error": "..." }` | More than 5 enquiries in 10 minutes from one IP (only behind the hosting proxy; skipped locally) |
| 502 | `{ "error": "We could not send your enquiry just now." }` | Every configured channel failed (see server log) |

`GET /api/enquiry` returns `{ "ok": true, "channels": { "telegram": true, "email": false } }`.
Use it after deployment to confirm the variables are picked up. It never exposes secrets.

Quick test from a terminal:

```bash
curl -s -X POST http://localhost:3000/api/enquiry -H 'Content-Type: application/json' \
  -d '{"name":"Test","channel":"+351 900 000 000","message":"Hello","consent":true}'
```

## What the message looks like in Telegram

```
New enquiry · Lontier

Name: Jane Doe
Reach at: +351 900 000 000
Regarding: Private Aviation

Jet to Nice on Friday.

Consent given · 2026-12-05 15:30 UTC
[ Reply on WhatsApp ]   (button, only when "Reach at" is a phone number)
```

Change the layout in `telegramMessage()` in `lib/telegram.ts`.

## Left for the developer to decide

- [ ] Create the bot and set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in production.
- [ ] Rate limiting is in memory (per server instance). On serverless hosting, move it to a shared
      store such as Upstash if strict limits matter. See the `TODO(dev)` in the route.
- [ ] Optional: add a CAPTCHA (for example Cloudflare Turnstile) if spam gets past the honeypot.
- [ ] Optional: keep a copy of each enquiry (database, Google Sheet or the Resend email channel
      once Lontier has a mailbox: `RESEND_API_KEY`, `ENQUIRY_TO`, `ENQUIRY_FROM`).
- [ ] Never commit `.env.local`. The bot token is a secret; if it leaks, revoke it in @BotFather.
- [ ] The privacy policy already names Telegram as a provider. Update `app/privacy/page.tsx`
      if another service is added.
