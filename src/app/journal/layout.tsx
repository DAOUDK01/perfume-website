import { pageMeta } from "@/lib/seo";

// Pages in this route are client components, so their SEO metadata lives here.
export const metadata = pageMeta({
  title: "Journal",
  description: "Stories, guides and notes on fragrance, craftsmanship and living with intention, from the e'eora journal.",
  path: "/journal",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
