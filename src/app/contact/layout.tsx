import { pageMeta } from "@/lib/seo";

// Pages in this route are client components, so their SEO metadata lives here.
export const metadata = pageMeta({
  title: "Contact Us",
  description: "Get in touch with e'eora for orders, product questions or support. Message us online or on Instagram @eeora.pk.",
  path: "/contact",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
