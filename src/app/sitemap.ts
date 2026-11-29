import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getVisibleProductsForSeo } from "@/lib/products-server";

// Rebuild the sitemap at most once an hour so new products get picked up.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/fragrances`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/journal`, lastModified: now, changeFrequency: "weekly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/policies`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const products = await getVisibleProductsForSeo();
  const productPages: MetadataRoute.Sitemap = products.map((p) => {
    const updated = p.updatedAt || p.createdAt;
    const date = updated ? new Date(updated) : now;
    return {
      url: `${SITE_URL}/product/${encodeURIComponent(p.id)}`,
      lastModified: Number.isNaN(date.getTime()) ? now : date,
      changeFrequency: "weekly",
      priority: 0.8,
      ...(p.image ? { images: [p.image] } : {}),
    };
  });

  return [...pages, ...productPages];
}
