/**
 * Lontier — site configuration.
 * Every contact detail on the site comes from here.
 * Phone, WhatsApp, Telegram, Instagram and the domain are confirmed.
 * No email yet (Dec 2026): the site asks people to call or WhatsApp. When a mailbox
 * exists, set `office` / `privacy` below and the Office row and privacy wording return.
 */
export const site = {
  name: "Lontier",
  tagline: "The art of connection",
  descriptor: "Luxury Lifestyle & Executive Concierge",
  description:
    "An exclusive concierge and lifestyle house for entrepreneurs, executives, investors, family offices and private individuals across Portugal and beyond.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lontier.pt",
  place: "Portugal",
  contact: {
    phoneDisplay: "+351 934 945 820",
    phoneHref: "tel:+351934945820",
    whatsappNumber: "351934945820", // digits only, used for wa.me links and enquiry delivery
    whatsappHref: "https://wa.me/351934945820",
    telegramHandle: "@Lontier",
    telegramHref: "https://t.me/Lontier",
    instagramHandle: "@lontier.pt",
    instagramHref: "https://www.instagram.com/lontier.pt/",
    office: null as string | null, // e.g. "office@lontier.pt" once the mailbox exists
    privacy: null as string | null, // e.g. "privacy@lontier.pt" (falls back to phone/WhatsApp)
  },
  year: 2026,
} as const;

/** Data controller named in the Privacy Policy (agreed: the owner personally, not a company). */
export const controller = {
  name: "Miriam Monteiro",
  place: "Portugal",
  nif: "333892460",
} as const;
