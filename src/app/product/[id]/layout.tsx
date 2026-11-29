import type { Metadata } from "next";
import { cache } from "react";
import { pageMeta } from "@/lib/seo";
import { CURRENCY, SITE_NAME, SITE_URL, socialImage } from "@/lib/site";
import {
  getProductForSeo,
  isInStock,
  isProductVisible,
} from "@/lib/products-server";

type Params = { params: Promise<{ id: string }> };

function decodeId(raw: string) {
  try {
    return decodeURIComponent(raw).trim();
  } catch {
    return raw.trim();
  }
}

// One DB lookup per request, shared by generateMetadata and the layout.
const loadProduct = cache(async (rawId: string) => getProductForSeo(decodeId(rawId)));

function describe(p: { name: string; tagline?: string; fullDescription?: string }) {
  const base = (p.fullDescription || p.tagline || "").replace(/\s+/g, " ").trim();
  const text = base
    ? `${p.name} by ${SITE_NAME}. ${base}`
    : `${p.name}, an eau de parfum by ${SITE_NAME}. Shop online in Pakistan.`;
  return text.length > 158 ? `${text.slice(0, 155).trimEnd()}…` : text;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const product = await loadProduct(id);
  const path = `/product/${encodeURIComponent(decodeId(id))}`;

  if (!product) {
    return pageMeta({
      title: "Fragrance",
      description: `Discover fragrances by ${SITE_NAME}.`,
      path,
    });
  }

  return pageMeta({
    title: product.name,
    description: describe(product),
    path,
    image: socialImage(product.image || product.images?.[0]),
    // Products hidden from the shop shouldn't appear in Google either.
    noIndex: !isProductVisible(product),
  });
}

export default async function ProductLayout({
  children,
  params,
}: Params & { children: React.ReactNode }) {
  const { id } = await params;
  const product = await loadProduct(id);

  const jsonLd =
    product && isProductVisible(product)
      ? {
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: describe(product),
          image: [product.image, ...(product.images || [])].filter(
            (src, i, all): src is string => Boolean(src) && all.indexOf(src) === i,
          ),
          sku: product.id,
          category: "Perfume",
          brand: { "@type": "Brand", name: SITE_NAME },
          url: `${SITE_URL}/product/${encodeURIComponent(product.id)}`,
          ...(Number(product.price) > 0
            ? {
                offers: {
                  "@type": "Offer",
                  price: Number(product.price).toFixed(2),
                  priceCurrency: CURRENCY,
                  availability: isInStock(product)
                    ? "https://schema.org/InStock"
                    : "https://schema.org/OutOfStock",
                  url: `${SITE_URL}/product/${encodeURIComponent(product.id)}`,
                  seller: { "@id": `${SITE_URL}/#organization` },
                },
              }
            : {}),
        }
      : null;

  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
      {children}
    </>
  );
}
