import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site, controller } from "@/lib/site";
import { services, founder } from "@/lib/content";
import "./globals.css";

/* Self-hosted fonts (no request to Google at build or run time).
   Brand guidelines (Délio Fortes, Dec 2026): EB Garamond for display, headlines and
   quotes (400, 500 and italic); Jost for body, navigation and UI (400 to 500, 300 for lead only). */
const garamond = localFont({
  src: [
    { path: "./fonts/eb-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/eb-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/eb-garamond-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/eb-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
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

const title = `${site.name} | ${site.descriptor} in Portugal`;
const keywords = [
  "luxury concierge Portugal", "lifestyle concierge Lisbon", "executive concierge", "private concierge Portugal",
  "private aviation Portugal", "luxury villas Portugal", "chauffeur service Portugal", "relocation to Portugal",
  "family office concierge", "Lontier", "Miriam Monteiro",
];

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords,
  authors: [{ name: controller.name, url: site.url }],
  creator: controller.name,
  publisher: site.name,
  category: "Lifestyle",
  alternates: { canonical: "/", languages: { en: "/", "x-default": "/" } },
  formatDetection: { telephone: true, email: false, address: false },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    locale: "en_GB",
    alternateLocale: ["pt_PT"],
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  manifest: "/manifest.webmanifest",
  other: { "geo.region": "PT", "geo.placename": "Portugal" },
};

export const viewport: Viewport = { themeColor: "#4B1E23", colorScheme: "dark", width: "device-width", initialScale: 1, viewportFit: "cover" };

/* Structured data (schema.org) so search engines understand who Lontier is.
   No email by design: contact is telephone, WhatsApp and Telegram. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      alternateName: `${site.name} Concierge`,
      slogan: site.tagline,
      description: site.description,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/brand/lontier-logo-600.png`, width: 600, height: 600 },
      image: `${site.url}/opengraph-image.png`,
      founder: { "@id": `${site.url}/#founder` },
      telephone: site.contact.phoneDisplay.replace(/\s/g, ""),
      sameAs: [site.contact.instagramHref, site.contact.telegramHref],
      areaServed: [{ "@type": "Country", name: "Portugal" }, { "@type": "Place", name: "Worldwide" }],
      knowsAbout: [...services.map((x) => x.title), "Luxury concierge", "Lifestyle management", "Executive concierge", "Portugal"],
      knowsLanguage: ["en", "pt"],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: site.contact.phoneDisplay.replace(/\s/g, ""),
          areaServed: ["PT", "Worldwide"],
          availableLanguage: ["English", "Portuguese"],
        },
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: `${site.name}, ${site.descriptor}`,
      description: site.description,
      url: site.url,
      image: `${site.url}/opengraph-image.png`,
      logo: `${site.url}/brand/lontier-logo-600.png`,
      telephone: site.contact.phoneDisplay.replace(/\s/g, ""),
      priceRange: "$$$$",
      address: { "@type": "PostalAddress", addressCountry: "PT" },
      areaServed: [{ "@type": "Country", name: "Portugal" }, { "@type": "Place", name: "Worldwide" }],
      provider: { "@id": `${site.url}/#organization` },
      sameAs: [site.contact.instagramHref, site.contact.telegramHref],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Concierge services",
        itemListElement: services.map((x) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: x.title,
            serviceType: x.title,
            description: [x.lead, ...x.body].join(" "),
            provider: { "@id": `${site.url}/#organization` },
            areaServed: [{ "@type": "Country", name: "Portugal" }, { "@type": "Place", name: "Worldwide" }],
          },
        })),
      },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#founder`,
      name: controller.name,
      jobTitle: "Founder",
      image: `${site.url}${founder.image}`,
      worksFor: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en",
      about: { "@id": `${site.url}/#organization` },
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${garamond.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        {/* Reveal animations only hide content when JavaScript is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
