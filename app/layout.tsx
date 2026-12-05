import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import "./globals.css";

/* Self-hosted fonts (no request to Google at build or run time).
   Brand guidelines (Délio Fortes, Dec 2026): EB Garamond for display, headlines and
   quotes (400, 500 and italic); Jost for body, navigation and UI (400–500, 300 for lead only). */
const garamond = localFont({
  src: [
    { path: "./fonts/eb-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/eb-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/eb-garamond-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-garamond",
  display: "swap",
});
const jost = localFont({
  src: [
    { path: "./fonts/jost-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "./fonts/jost-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/jost-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.descriptor}`, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [{ url: "/images/position.jpg", width: 1024, height: 1280, alt: site.name }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#151b24", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${garamond.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        {/* Reveal animations only hide content when JavaScript is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
