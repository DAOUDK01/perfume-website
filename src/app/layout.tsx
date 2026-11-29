import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import AppShell from "./AppShell";
import { ClientProviders } from "@/components/ClientProviders";

// Light, clean humanist sans used for all text (headings + body).
const brandFont = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-brand",
});

export const metadata: Metadata = {
  title: "e'eora | Quiet Fragrances",
  description:
    "e'eora. A quiet expression of scent. Thoughtfully crafted fragrances that speak softly.",
  keywords: "fragrance, perfume, luxury, minimal, scent",
  openGraph: {
    title: "e'eora | Quiet Fragrances",
    description: "A quiet expression of scent",
  },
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
      <body className="bg-background text-foreground font-sans">
        <ClientProviders>
          <AppShell>{children}</AppShell>
        </ClientProviders>
      </body>
    </html>
  );
}
