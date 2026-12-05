import type { Enquiry } from "./enquiry";

/**
 * Telegram delivery for the enquiry form (official Bot API, no SDK needed).
 *
 * Environment:
 *   TELEGRAM_BOT_TOKEN   token from @BotFather (required)
 *   TELEGRAM_CHAT_ID     chat that receives enquiries; several ids may be separated by commas (required)
 *   TELEGRAM_THREAD_ID   topic id inside a forum group (optional)
 */
export const telegramConfigured = () => Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);

const h = (s: string) => s.replace(/[&<>]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[ch]!);

/** The message as it appears in Telegram (HTML parse mode). Edit the layout here. */
export function telegramMessage(e: Enquiry, siteName: string) {
  return [
    `<b>New enquiry · ${h(siteName)}</b>`,
    "",
    `<b>Name:</b> ${h(e.name)}`,
    `<b>Reach at:</b> ${h(e.channel)}`,
    ...(e.topic ? [`<b>Regarding:</b> ${h(e.topic)}`] : []),
    "",
    // Telegram caps a message at 4096 characters, so long requests are trimmed.
    h(e.message.length > 3300 ? e.message.slice(0, 3300) + " …" : e.message),
    "",
    `<i>Consent given · ${e.receivedAt.slice(0, 16).replace("T", " ")} UTC</i>`,
  ].join("\n");
}

/** Sends the enquiry to every configured chat. Resolves if at least one chat received it. */
export async function sendTelegram(e: Enquiry, siteName: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN!;
  const chats = process.env.TELEGRAM_CHAT_ID!.split(",").map((s) => s.trim()).filter(Boolean);
  const thread = process.env.TELEGRAM_THREAD_ID;
  const digits = e.channel.replace(/\D/g, "");
  // When the visitor left a phone number, add a button that opens a WhatsApp chat with them.
  const looksLikePhone = digits.length >= 9 && digits.length <= 15 && !e.channel.includes("@");

  const results = await Promise.allSettled(
    chats.map(async (chat_id) => {
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        signal: AbortSignal.timeout(8000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id,
          text: telegramMessage(e, siteName),
          parse_mode: "HTML",
          link_preview_options: { is_disabled: true },
          ...(thread && { message_thread_id: Number(thread) }),
          ...(looksLikePhone && { reply_markup: { inline_keyboard: [[{ text: "Reply on WhatsApp", url: `https://wa.me/${digits}` }]] } }),
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; description?: string };
      if (!res.ok || !json.ok) throw new Error(`Telegram ${res.status} (chat ${chat_id}): ${json.description ?? "unknown error"}`);
    }),
  );
  const failed = results.filter((r): r is PromiseRejectedResult => r.status === "rejected");
  failed.forEach((f) => console.error("[enquiry] telegram:", f.reason));
  if (failed.length === chats.length) throw new Error("Telegram delivery failed for every chat.");
}
