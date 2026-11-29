/**
 * Site-wide SEO settings.
 *
 * SITE_URL: set NEXT_PUBLIC_SITE_URL (e.g. https://www.eeora.pk) in the
 * hosting environment once the custom domain is live. On Vercel it falls
 * back to the project's production URL automatically.
 */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return `https://${vercelProd}`;
  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl) return `https://${vercelUrl}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "e'eora";
export const SITE_TAGLINE = "Quiet Fragrances";
export const SITE_DESCRIPTION =
  "e'eora is a fragrance house from Pakistan making quiet, thoughtfully composed perfumes for men and women. Scents that settle softly on the skin. Shop e'eora perfumes and testers online.";
export const DEFAULT_OG_IMAGE =
  "https://res.cloudinary.com/djb0ekljm/image/upload/c_fill,w_1200,h_630,q_auto,f_jpg/v1777143245/b1628cb8-edec-4b26-986d-b0ac5a39a394_cyxep3.png";
/** Brand logo used for the favicon, Google's site icon and Organization schema. */
export const BRAND_LOGO =
  "https://res.cloudinary.com/djb0ekljm/image/upload/c_pad,b_white,w_512,h_512,f_png/v1795977016/e_eora_opeh6x.jpg";
export const INSTAGRAM_URL = "https://www.instagram.com/eeora.pk/";
export const CURRENCY = "PKR";

/** Resize a Cloudinary image URL for social previews (1200x630). */
export function socialImage(url?: string | null) {
  if (!url) return DEFAULT_OG_IMAGE;
  const marker = "/image/upload/";
  if (url.includes("res.cloudinary.com") && url.includes(marker)) {
    return url.replace(marker, `${marker}c_fill,w_1200,h_630,q_auto,f_jpg/`);
  }
  return url;
}
