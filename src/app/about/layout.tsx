import { pageMeta } from "@/lib/seo";

// Pages in this route are client components, so their SEO metadata lives here.
export const metadata = pageMeta({
  title: "Our Story",
  description: "The story behind e'eora: a Pakistani fragrance house that believes elegance needs restraint. Quiet, intentional perfumes made to complement you, never overwhelm.",
  path: "/about",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
