# Lontier: website (Next.js)

Luxury Lifestyle & Executive Concierge · *The art of connection*

Production build of the approved design (`lontier-demo.html`), as a Next.js 16
App Router project in TypeScript. There's no UI library and no CSS framework.
The stylesheet is the approved one, so the site looks exactly like the demo.

## Run it

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Where things live

| Path | What |
|---|---|
| `lib/site.ts` | **All contact details**, the domain, and the data controller named in the Privacy Policy. No email yet (contact by phone and WhatsApp). |
| `lib/content.ts` | Page copy: the seven services, pillars, steps, Why Us. |
| `components/Sections.tsx` | Static sections: Hero, The Founder, Philosophy, How It Works, Beyond Borders, Why Us, The House, Quote, Footer. |
| `components/Services.tsx` | III. What We Do. The accordion (one panel open at a time); "Enquire about X" pre-fills the form. |
| `components/Enquiry.tsx` | VIII. Enquiry. Contact channels plus the four-field form (posts to `/api/enquiry`). |
| `components/Chrome.tsx` | Floating UI: nav, progress line, Enquire pill, "Ring the bell" contact dock. |
| `components/CookieConsent.tsx` | GDPR banner. `getConsent()` tells you whether analytics may load. |
| `components/Motion.tsx` | Scroll motion (word-by-word headlines, fade-ups, frame reveals, photo drift). Off under *reduce motion*. |
| `components/Frame.tsx` | The single image frame of the design system (photo + one hairline; `print` 4:5 or `arch`). |
| `app/privacy/page.tsx` | Privacy Policy page (**draft**, see below). |
| `app/api/enquiry/route.ts` | Enquiry endpoint: validation, honeypot, delivery to the Telegram bot (optional email copy via Resend). |
| `scripts/telegram.mjs` | Telegram helpers: `npm run telegram:chat-id` and `npm run telegram:test`. |
| `app/globals.css` | The approved stylesheet + the v11 design-system rules (at the end). |
| `app/fonts/` | Self-hosted EB Garamond (400, 500, italic) and Jost (300–500), per the brand guidelines. No calls to Google. |
| `public/images/` | All photography. `next/image` serves AVIF/WebP at the right size. `founder-miriam.jpg` is Miriam's portrait, shown whole (never crop it); `founder-alt.jpg` is the second shot. |

## Enquiry delivery (Telegram bot)

Developer handover with the API contract, test commands and open decisions: `docs/ENQUIRY-TELEGRAM.md`.

Every enquiry is posted by a Telegram bot to a chat you choose: your own chat
with the bot, or a private group (so several people can follow enquiries).
When the visitor leaves a phone number, the message has a **Reply on WhatsApp**
button. Visitors also get a "Continue on WhatsApp" button after sending, and if
delivery ever fails, the error offers the same WhatsApp link, so no enquiry is lost.

**Setup (about 3 minutes)**
1. In Telegram, open **@BotFather** → `/newbot` → choose a name (e.g. *Lontier
   Enquiries*) and a username ending in `bot`. BotFather replies with a **token**.
2. Decide where enquiries should arrive:
   - *Just you:* open your new bot and press **Start**.
   - *A team:* create a private group, add the bot to it, and send any message in the group.
3. Find the chat id. Either run `TELEGRAM_BOT_TOKEN=<token> npm run telegram:chat-id`
   from this folder, or open `https://api.telegram.org/bot<TOKEN>/getUpdates` in a
   browser and copy the `chat` → `id` value. A group id starts with `-100`.
   Optional check: `TELEGRAM_BOT_TOKEN=… TELEGRAM_CHAT_ID=… npm run telegram:test`
   sends a test message.
4. In the hosting dashboard (Vercel: *Settings → Environment Variables*;
   Netlify: *Site configuration → Environment variables*) set
   `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`, then **redeploy**.
5. Send a test enquiry from the site.

Keep the token secret. It lives only in the hosting settings, never in the code.
If it leaks, use `/revoke` in @BotFather and update the variable.

**Email (optional)**: also set `RESEND_API_KEY`, `ENQUIRY_TO`, `ENQUIRY_FROM`
to keep a written copy of each enquiry.

## Deploy (free)

**Netlify (free plan allows commercial sites)**
1. Push this folder to a GitHub repository.
2. On netlify.com: *Add new project → Import from Git →* choose the repo.
   Netlify detects Next.js; keep the defaults and deploy.
3. *Site configuration → Environment variables*: add the variables above.
4. *Domain management*: connect `lontier.pt` (and `www.lontier.pt`), then set `NEXT_PUBLIC_SITE_URL=https://lontier.pt`.

**Vercel (made by the Next.js team; the free Hobby plan is for non-commercial use)**
Good for showing the client a preview link: `npx vercel` from this folder, or
import the GitHub repo on vercel.com. For the live business site use Vercel Pro
or Netlify.

## Before launch

- Email: none yet, so the site and the Privacy Policy point to phone and WhatsApp. When a mailbox
  exists, set `office` / `privacy` in `lib/site.ts`: the Office row and the privacy wording come back.
- Telegram delivery configured (see above) and tested with a real enquiry.
- Privacy Policy: controller filled in (Miriam Monteiro, NIF). Hosting is stated as Vercel Inc. and
  retention as 12 months (enquiries), 5 years after the relationship (clients), 10 years (accounting),
  2 years after consent ends. Change them in `app/privacy/page.tsx` if any of these differ.
- Brand guidelines v2 (Délio Fortes, Dec 2026) are applied 1:1:
  - Logo: vectors traced from the guidelines in `public/brand/` (stacked lockup, crown "JL" monogram,
    wordmark, all Antique Gold). Hero = the wordmark exactly as on guidelines slide 7 (underlined initial,
    `lontier-wordmark-underlined.svg`) with the logo mark top left; nav = mark + wordmark (no underline);
    privacy bar = wordmark; footer = stacked lockup.
    If Délio sends master SVGs, drop them over the files in `public/brand/` with the same names.
  - Favicon, app icons, manifest icons and the social preview image come from the monogram
    (`app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`, `app/opengraph-image.png`).
    Regenerate them with `scripts`-style Python if the logo changes.
  - Colours: three approved surfaces (Warm Stone, Deep Burgundy, Midnight Navy). Champagne for display
    and body on the dark surfaces, Antique Gold for hairlines, CTAs, numerals and quoted house lines,
    Midnight Navy as body ink on stone, Dark Gold for CTA hover. Olive Moss is off-UI.
  - Type: EB Garamond 400 for headlines (upright; display -0.05em, section headlines -0.02em, sub-headers 0),
    EB Garamond italic (400/500) only for quotes and house lines, Jost 400 for body and UI,
    caps UI +0.32em, slogan 0.26em.
  - Cover composition in the hero: headline, short gold rule, italic house line, double-line frame.
    Quote section follows the stone example card (monogram, gold quote mark, italic quote, caps attribution).
  - Client feedback after go-live (Miriam, 5 Dec 2026): no frame or ornaments in the hero, the logo mark
    top left (hero and nav), and a footer with only the logo and the name. The hero shows the wordmark
    logo artwork (not typed text), the slogan, one house line and two buttons, on a Midnight Navy ground
    with a Deep Burgundy glow (both palette colours).
  - Hero scroll animation: the hero is one screen and is NOT pinned (client feedback, 6 Dec 2026: one swipe
    must move the page). While it scrolls away, the Deep Burgundy glow spreads over it and the sticky nav
    takes over once three quarters of it are gone. Driven by the CSS variable `--hp` set in
    `components/Chrome.tsx`; styles are at the end of `app/globals.css`.
  - Picture frames (Assets slides): 01 offset double frame with corner marks on Miriam's portrait,
    02 arch with Warm Stone border on The House, 03 thin gold frame on the service panel photos.
    04 (detail rectangle) is not used.
  - Gold wax seal: on the statement card under the portrait
    (`public/brand/lontier-seal.webp`). The filigree files (`public/brand/filigree-*.png`) are kept but not used on the page. All three were cut out of the guidelines slides;
    replace them with Délio's master files under the same names when available.
  - Every colour in `app/globals.css` is one of the eight palette colours (or a tint of one).
  - The wordmark in the nav is the plain one (client rejected the underlined "L").
- SEO: title template, description, keywords, canonical, Open Graph and Twitter cards, robots,
  sitemap, web manifest and schema.org JSON-LD (Organization, ProfessionalService, Person, WebSite,
  no email) live in `app/layout.tsx`. Set `NEXT_PUBLIC_SITE_URL` if the domain is not lontier.pt.
- Map label: `public/images/beyond-map-gold-no-label.png` is ready if "LISBON"
  should go (one line in `BeyondBorders`).
- Photos i, iii and iv show third-party brand logos (Chanel, Rolls-Royce,
  Valentino, Cartier): confirm the usage rights or retouch them.
- If analytics are added, load them only when `getConsent() === "all"`.
