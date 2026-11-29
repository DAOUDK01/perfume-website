import { pageMeta } from "@/lib/seo";

// Pages in this route are client components, so their SEO metadata lives here.
export const metadata = pageMeta({
  title: "Message Sent",
  description: "Thank you for contacting e'eora.",
  path: "/contact/confirmation",
  noIndex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
