/**
 * Enquiry form contract, shared by the form (components/Enquiry.tsx) and the API (app/api/enquiry/route.ts).
 * Change a field here and both sides follow.
 */
export type EnquiryPayload = {
  /** Visitor's name. Required, max 120 characters. */
  name: string;
  /** How to reach them: phone, WhatsApp, Telegram handle or email. Required, max 200. */
  channel: string;
  /** What they need. Required, max 4000. */
  message: string;
  /** Service the form was opened from (for example "Private Aviation"). Optional, max 120. */
  topic?: string;
  /** Must be true: the visitor ticked the privacy consent box. */
  consent: boolean;
  /** Honeypot. Humans never see this field; if it has a value the request is silently dropped. */
  company?: string;
};

export type Enquiry = { name: string; channel: string; message: string; topic: string; receivedAt: string };

export const LIMITS = { name: 120, channel: 200, message: 4000, topic: 120 } as const;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export type ParseResult = { ok: true; enquiry: Enquiry } | { ok: false; status: 400 | 422; error: string } | { ok: false; status: 200; bot: true };

/** Validates the raw JSON body. Never throws. */
export function parseEnquiry(body: unknown): ParseResult {
  if (!body || typeof body !== "object") return { ok: false, status: 400, error: "Invalid request." };
  const b = body as Record<string, unknown>;
  if (str(b.company, 200)) return { ok: false, status: 200, bot: true };
  const enquiry: Enquiry = {
    name: str(b.name, LIMITS.name),
    channel: str(b.channel, LIMITS.channel),
    message: str(b.message, LIMITS.message),
    topic: str(b.topic, LIMITS.topic),
    receivedAt: new Date().toISOString(),
  };
  if (!enquiry.name || !enquiry.channel || !enquiry.message) return { ok: false, status: 422, error: "Please fill in all three fields." };
  if (b.consent !== true) return { ok: false, status: 422, error: "Please confirm consent to process your details." };
  return { ok: true, enquiry };
}

/** Plain-text version (server log, optional email copy). */
export function enquiryText(e: Enquiry, siteName: string) {
  return [`New enquiry · ${siteName}`, "", `Name: ${e.name}`, `Reach at: ${e.channel}`, ...(e.topic ? [`Regarding: ${e.topic}`] : []), "", e.message, "", `Consent given: yes (${e.receivedAt})`].join("\n");
}
