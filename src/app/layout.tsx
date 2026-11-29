import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import AppShell from "./AppShell";
import { ClientProviders } from "@/components/ClientProviders";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  INSTAGRAM_URL,
  BRAND_LOGO,
} from "@/lib/site";

// Light, clean humanist sans used for all text (headings + body).
// Figtree is a variable font: omitting `weight` loads one file for every
// weight instead of one file per weight.
const brandFont = Figtree({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-brand",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | ${SITE_TAGLINE} — Perfumes in Pakistan`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "e'eora",
    "eeora",
    "perfume Pakistan",
    "fragrance Pakistan",
    "buy perfume online Pakistan",
    "perfume for men",
    "perfume for women",
    "unisex perfume",
    "eau de parfum",
    "perfume tester",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_PK",
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f4f4f2",
};

// Brand + website structured data for Google (knowledge panel, sitelinks).
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      alternateName: ["eeora", "e'eora Perfumes"],
      logo: {
        "@type": "ImageObject",
        url: BRAND_LOGO,
        width: 512,
        height: 512,
      },
      image: BRAND_LOGO,
      sameAs: [INSTAGRAM_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: ["eeora", "e'eora Perfumes"],
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-PK",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={brandFont.variable}
      suppressHydrationWarning
    >
      <head>
        {/* Start connecting to the image/video CDN before it's needed */}
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body className="bg-background text-foreground font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ClientProviders>
          <AppShell>{children}</AppShell>
        </ClientProviders>
      </body>
    </html>
  );
}
