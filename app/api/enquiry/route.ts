import { NextResponse } from "next/server";
import { site } from "@/lib/site";
import { parseEnquiry, enquiryText, type Enquiry } from "@/lib/enquiry";
import { sendTelegram, telegramConfigured } from "@/lib/telegram";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/enquiry  receives the enquiry form and delivers it to the house.
 * GET  /api/enquiry  health check: which delivery channels are configured (no secrets).
 *
 * Delivery channels (environment variables, see .env.example and docs/ENQUIRY-TELEGRAM.md):
 *  1. Telegram bot (primary): TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID
 *  2. Email via Resend (optional written copy): RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM
 * The visitor sees success if at least one configured channel delivered.
 * With nothing configured the enquiry is only logged (demo mode), so the form can be tested locally.
 */

// Basic flood protection: 5 enquiries per 10 minutes per IP. In-memory, so per server instance.
// TODO(dev): for strict limits on serverless hosting, move this to a shared store (for example Upstash).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

const emailConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_TO);

export function GET() {
  return NextResponse.json({ ok: true, channels: { telegram: telegramConfigured(), email: emailConfigured() } });
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = parseEnquiry(body);
  if (!parsed.ok) {
    // Honeypot hit: pretend success, send nothing.
    if ("bot" in parsed) return NextResponse.json({ ok: true });
    return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  }
  const e = parsed.enquiry;

  // The hosting proxy sets x-forwarded-for. Without it (local development, tests) the limit is skipped.
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
  if (ip && limited(ip)) return NextResponse.json({ error: "Too many enquiries. Please try again later or message us on WhatsApp." }, { status: 429 });

  const text = enquiryText(e, site.name);
  const jobs: Array<[string, Promise<void>]> = [];
  if (telegramConfigured()) jobs.push(["telegram", sendTelegram(e, site.name)]);
  if (emailConfigured()) jobs.push(["email", sendEmail(e, text)]);

  if (jobs.length === 0) {
    console.info("[enquiry] no delivery channel configured, logged only\n" + text);
    return NextResponse.json({ ok: true, delivered: [] });
  }

  const results = await Promise.allSettled(jobs.map(([, p]) => p));
  const delivered = jobs.filter((_, i) => results[i].status === "fulfilled").map(([n]) => n);
  results.forEach((r, i) => r.status === "rejected" && console.error(`[enquiry] ${jobs[i][0]} failed:`, r.reason));

  if (delivered.length === 0) return NextResponse.json({ error: "We could not send your enquiry just now." }, { status: 502 });
  return NextResponse.json({ ok: true, delivered });
}

/** Resend email (optional second channel, useful as a written record). Off until Lontier has a mailbox. */
async function sendEmail(e: Enquiry, text: string) {
  const esc = (s: string) => s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]!);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(8000),
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM ?? `${site.name} <onboarding@resend.dev>`,
      to: process.env.ENQUIRY_TO!.split(",").map((s) => s.trim()),
      subject: `New enquiry${e.topic ? ` · ${e.topic}` : ""} · ${e.name}`,
      text,
      html: `<pre style="font:14px/1.6 Georgia,serif;white-space:pre-wrap">${esc(text)}</pre>`,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`);
}
