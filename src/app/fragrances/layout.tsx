import { pageMeta } from "@/lib/seo";

// Pages in this route are client components, so their SEO metadata lives here.
export const metadata = pageMeta({
  title: "Shop Perfumes",
  description: "Shop the e'eora collection: perfumes for men and women, unisex scents and tester packs. Quiet, thoughtfully composed fragrances, available online in Pakistan.",
  path: "/fragrances",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
