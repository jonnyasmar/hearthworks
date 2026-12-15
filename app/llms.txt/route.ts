import {
  COMPANY_NAME,
  CONTACT_EMAIL,
  SITE_DESCRIPTION,
  SITE_URL,
  visibleProducts,
} from "../products";

export const dynamic = "force-static";

// A plain-text summary for AI answer engines (llmstxt.org format), built from
// the same product list as the page so hidden products never appear.
export function GET() {
  const products = visibleProducts
    .map((p) => `- [${p.name}](${p.url}): ${p.tagline}`)
    .join("\n");

  const body = `# Hearthworks

> ${SITE_DESCRIPTION}

## Products

${products}

## Company

- [Privacy](${SITE_URL}/privacy)
- [Terms](${SITE_URL}/terms)
- Contact: ${CONTACT_EMAIL}
- Legal entity: ${COMPANY_NAME}
`;

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
