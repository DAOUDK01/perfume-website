/**
 * Server-only product lookups for metadata, structured data and the sitemap.
 * Mirrors /api/products: checks the local DB and Atlas, with short timeouts
 * so a slow database never holds up page rendering for long.
 */
import {
  connectToLocalDb,
  connectToAtlasDb,
  safeDbOperation,
} from "@/lib/mongodb";

export type SeoProduct = {
  id: string;
  name: string;
  tagline?: string;
  fullDescription?: string;
  price?: number;
  image?: string;
  images?: string[];
  category?: string;
  stock?: number;
  manualOutOfStock?: boolean;
  showOnWebsite?: boolean;
  updatedAt?: string | Date;
  createdAt?: string | Date;
};

const CONNECT_TIMEOUT = 2500;
const QUERY_TIMEOUT = 2500;

async function getDbs(): Promise<any[]> {
  const [local, atlas] = await Promise.all([
    safeDbOperation(() => connectToLocalDb(), { db: null } as any, CONNECT_TIMEOUT, "SEO local DB"),
    safeDbOperation(() => connectToAtlasDb(), { db: null } as any, CONNECT_TIMEOUT, "SEO atlas DB"),
  ]);
  return [local?.db, atlas?.db].filter(Boolean);
}

function isVisible(p: SeoProduct) {
  const v: unknown = p.showOnWebsite;
  return !(v === false || v === "false" || v === "0" || v === 0);
}

export function isInStock(p: SeoProduct) {
  const manual: unknown = p.manualOutOfStock;
  const forcedOut = manual === true || manual === "true" || manual === "1";
  return !forcedOut && Number(p.stock || 0) > 0;
}

export async function getProductForSeo(id: string): Promise<SeoProduct | null> {
  const dbs = await getDbs();
  for (const db of dbs) {
    for (const name of ["products", "product"]) {
      const found = await safeDbOperation(
        () => db.collection(name).findOne({ id }),
        null as any,
        QUERY_TIMEOUT,
        `SEO ${name} lookup`,
      );
      if (found) return found as SeoProduct;
    }
  }
  return null;
}

export async function getVisibleProductsForSeo(): Promise<SeoProduct[]> {
  const dbs = await getDbs();
  const byId = new Map<string, SeoProduct>();
  for (const db of dbs) {
    for (const name of ["products", "product"]) {
      const rows = (await safeDbOperation(
        () =>
          db
            .collection(name)
            .find({}, { projection: { id: 1, showOnWebsite: 1, updatedAt: 1, createdAt: 1, image: 1 } })
            .toArray(),
        [],
        QUERY_TIMEOUT,
        `SEO ${name} list`,
      )) as SeoProduct[];
      for (const p of rows) {
        if (p?.id && isVisible(p) && !byId.has(p.id)) byId.set(p.id, p);
      }
    }
  }
  return Array.from(byId.values());
}

export { isVisible as isProductVisible };
