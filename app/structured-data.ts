import {
  COMPANY_DESCRIPTION,
  COMPANY_NAME,
  CONTACT_EMAIL,
  SITE_URL,
  visibleProducts,
  type Product,
} from "./products";

const ORG_ID = `${SITE_URL}/#organization`;
const productId = (p: Product) => `${SITE_URL}/#${p.id}`;

function softwareApplication(p: Product) {
  return {
    "@type": "SoftwareApplication",
    "@id": productId(p),
    name: p.name,
    description: p.tagline,
    url: p.url,
    applicationCategory: p.applicationCategory,
    operatingSystem: p.operatingSystem,
    // The company is the maker; this is the link answer engines follow from a
    // product back to Hearthworks.
    publisher: { "@id": ORG_ID },
    creator: { "@id": ORG_ID },
    ...(p.appStoreUrl && {
      installUrl: p.appStoreUrl,
      sameAs: [p.appStoreUrl],
    }),
  };
}

/**
 * One @graph for the home page: the company, the site, and a
 * SoftwareApplication per visible product. The company lists each product as
 * an Offer's itemOffered (schema.org Organization.makesOffer), which points at
 * the SoftwareApplication node by @id.
 */
export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "Hearthworks",
        legalName: COMPANY_NAME,
        url: SITE_URL,
        description: COMPANY_DESCRIPTION,
        email: CONTACT_EMAIL,
        address: { "@type": "PostalAddress", addressCountry: "US" },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: CONTACT_EMAIL,
        },
        makesOffer: visibleProducts.map((p) => ({
          "@type": "Offer",
          url: p.url,
          itemOffered: { "@id": productId(p) },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Hearthworks",
        publisher: { "@id": ORG_ID },
      },
      ...visibleProducts.map(softwareApplication),
    ],
  };
}
