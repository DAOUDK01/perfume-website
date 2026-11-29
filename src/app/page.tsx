import { pageMeta } from "@/lib/seo";
import { SITE_DESCRIPTION } from "@/lib/site";
import HomeClient from "./HomeClient";

export const metadata = {
  ...pageMeta({
    title: "e'eora | Quiet Fragrances — Perfumes in Pakistan",
    description: SITE_DESCRIPTION,
    path: "/",
  }),
  // Homepage uses the full title as-is (no "| e'eora" suffix).
  title: { absolute: "e'eora | Quiet Fragrances — Perfumes in Pakistan" },
};

export default function Page() {
  return <HomeClient />;
}
