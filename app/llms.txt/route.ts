import { site, controller } from "@/lib/site";
import { services, steps, reasons, pillars } from "@/lib/content";

/**
 * /llms.txt: a plain-language summary for AI assistants and answer engines (GEO).
 * Generated from the same content as the page, so it never drifts.
 */
export const dynamic = "force-static";

export function GET() {
  const c = site.contact;
  const md = [
    `# ${site.name}`,
    "",
    `> ${site.name} is a ${site.descriptor.toLowerCase()} based in ${site.place}. ${site.description} Slogan: "${site.tagline}".`,
    "",
    "## Key facts",
    `- Founder: ${controller.name}`,
    `- Based in: ${site.place} (Lisbon), serving clients in Portugal and worldwide through a network of partners`,
    "- Clients: entrepreneurs, executives, investors, family offices and private individuals",
    "- Works by appointment; one point of contact for every request",
    `- Languages: English, Portuguese`,
    `- Website: ${site.url}`,
    "",
    "## Services",
    ...services.map((s) => `- **${s.title}**: ${[s.lead, ...s.body].join(" ")}`),
    "",
    "## Philosophy",
    ...pillars.map((p) => `- **${p.t}**: ${p.p}`),
    "",
    "## How it works",
    ...steps.map((s, i) => `${i + 1}. **${s.t}**: ${s.p.join(" ")}`),
    "",
    "## Why clients choose Lontier",
    ...reasons.map((r) => `- **${r.k}**: ${r.v}`),
    "",
    "## Contact",
    `- Telephone and WhatsApp: ${c.phoneDisplay} (${c.whatsappHref})`,
    `- Telegram: ${c.telegramHandle} (${c.telegramHref})`,
    `- Instagram: ${c.instagramHandle} (${c.instagramHref})`,
    `- Enquiry form: ${site.url}/#enquiry`,
    "",
    "## Pages",
    `- [Home](${site.url}/): services, how it works, enquiry form`,
    `- [Privacy Policy](${site.url}/privacy)`,
    "",
  ].join("\n");
  return new Response(md, { headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
