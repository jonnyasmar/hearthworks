// Single source of truth for the products Hearthworks presents publicly.
// It feeds the home-page cards, the JSON-LD graph, llms.txt and the site
// description, so nothing hidden here can leak into any of them.

/**
 * tastetest is pre-launch. While this is false the product is filtered out of
 * every visible surface: cards, JSON-LD, llms.txt and the site description.
 * Flip it to true at launch and nothing else needs to change.
 */
export const SHOW_TASTETEST: boolean = false;

/**
 * House Cup is not on Google Play yet. When the listing is live, set
 * GOOGLE_PLAY_URL to it and flip this to true to show the badge on the House
 * Cup card. The badge artwork already lives at public/stores/google-play.svg.
 */
export const SHOW_GOOGLE_PLAY: boolean = false;
export const GOOGLE_PLAY_URL = "";

export const SITE_URL = "https://hearthworks.dev";
export const COMPANY_NAME = "Hearthworks, LLC";
export const CONTACT_EMAIL = "hello@hearthworks.dev";
export const COMPANY_DESCRIPTION =
  "Hearthworks, LLC is a United States–based independent software studio. We design, build, and operate our own web and mobile products end-to-end.";

export type Product = {
  /** URL fragment id and JSON-LD node id: `${SITE_URL}/#${id}`. */
  id: string;
  name: string;
  /** Short form for running text, e.g. "House Cup". */
  shortName: string;
  eyebrow: string;
  /** One line, taken from the product's own live site. */
  tagline: string;
  url: string;
  /** Square app icon under public/, shown on the card. */
  icon?: string;
  /** The product's own signature colour, used for the card's glow. */
  accent: string;
  supportUrl?: string;
  privacyUrl?: string;
  appStoreUrl?: string;
  googlePlayUrl?: string;
  /** schema.org SoftwareApplication fields. */
  applicationCategory: string;
  operatingSystem: string;
  visible: boolean;
};

const PRODUCTS: Product[] = [
  {
    id: "house-cup",
    name: "House Cup: Points & Rewards",
    shortName: "House Cup",
    eyebrow: "Family · iPhone, iPad and the web",
    tagline:
      "A family points and rewards app. Parents give kids points for chores, kindness and effort, and kids save up for rewards their parents choose.",
    url: "https://housecup.app",
    icon: "/products/house-cup.webp",
    accent: "#f5d896",
    supportUrl: "https://housecup.app/support",
    privacyUrl: "https://housecup.app/privacy",
    appStoreUrl:
      "https://apps.apple.com/us/app/house-cup-points-rewards/id6777852089",
    googlePlayUrl: SHOW_GOOGLE_PLAY ? GOOGLE_PLAY_URL : undefined,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "iOS, Web",
    visible: true,
  },
  {
    id: "spake",
    name: "Spake",
    shortName: "Spake",
    eyebrow: "Notes · Mac",
    tagline:
      "A voice note with a video of your screen. Plain files, on your Mac — no account, no subscription.",
    url: "https://spake.app",
    icon: "/products/spake.webp",
    accent: "#c4543a",
    supportUrl: "https://spake.app/support",
    privacyUrl: "https://spake.app/privacy",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "macOS 15 or later",
    visible: true,
  },
  {
    id: "tastetest",
    name: "tastetest",
    shortName: "tastetest",
    eyebrow: "Design",
    tagline: "A human gut-check for AI-made design.",
    url: "https://tastetest.ing",
    accent: "#fb923c",
    applicationCategory: "DesignApplication",
    operatingSystem: "Web",
    visible: SHOW_TASTETEST,
  },
];

export const visibleProducts: Product[] = PRODUCTS.filter((p) => p.visible);

const listFormat = new Intl.ListFormat("en", {
  style: "long",
  type: "conjunction",
});

/** "House Cup and Spake", built from the visible products only. */
export const visibleProductNames: string = listFormat.format(
  visibleProducts.map((p) => p.shortName),
);

export const SITE_DESCRIPTION = `${COMPANY_NAME} is an independent software studio in the United States. It makes ${visibleProductNames}.`;
