import { pageMeta } from "@/lib/seo";
import {
  BRAND_LOGO,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/site";
import HomeClient from "./HomeClient";

const HOME_TITLE = `${SITE_NAME} | ${SITE_TAGLINE} — Perfumes in Pakistan`;

export const metadata = {
  ...pageMeta({
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    path: "/",
  }),
  // Homepage uses the full title as-is (no "| e'eora" suffix).
  title: { absolute: HOME_TITLE },
};

// Marks this URL as the site's main page, so search engines lead with it
// for brand searches instead of an inner page like /about.
const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: `${SITE_URL}/`,
  name: HOME_TITLE,
  description: SITE_DESCRIPTION,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  primaryImageOfPage: BRAND_LOGO,
  inLanguage: "en-PK",
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <HomeClient />
    </>
  );
}
