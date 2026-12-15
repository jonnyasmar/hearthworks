import Image from "next/image";
import { SHOW_GOOGLE_PLAY, type Product } from "../products";

const linkClass =
  "text-neutral-100 underline underline-offset-4 hover:text-white transition-colors";

export function ProductCard({ product }: { product: Product }) {
  const headingId = `product-${product.id}`;
  const host = new URL(product.url).host;

  return (
    <article
      aria-labelledby={headingId}
      className="rounded-xl border border-neutral-900 bg-gradient-to-b from-neutral-950/80 to-neutral-950/40 p-8 space-y-5"
    >
      <h3
        id={headingId}
        className="text-2xl font-semibold tracking-tight text-neutral-100"
      >
        {product.name}
      </h3>
      <p className="text-sm uppercase tracking-wide text-neutral-500">
        {product.eyebrow}
      </p>
      <p className="text-neutral-300 leading-relaxed">{product.tagline}</p>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        {product.appStoreUrl && (
          <a
            href={product.appStoreUrl}
            rel="noopener"
            aria-label={`Download ${product.shortName} on the App Store`}
          >
            <Image
              src="/stores/app-store.svg"
              alt="Download on the App Store"
              width={120}
              height={40}
              unoptimized
            />
          </a>
        )}
        {/*
          Google Play badge slot. Off until the listing is published: set
          SHOW_GOOGLE_PLAY and GOOGLE_PLAY_URL in app/products.ts to enable.
        */}
        {SHOW_GOOGLE_PLAY && product.googlePlayUrl && (
          <a
            href={product.googlePlayUrl}
            rel="noopener"
            aria-label={`Get ${product.shortName} on Google Play`}
          >
            <Image
              src="/stores/google-play.svg"
              alt="Get it on Google Play"
              width={135}
              height={40}
              unoptimized
            />
          </a>
        )}
        <a href={product.url} rel="noopener" className={`text-sm ${linkClass}`}>
          Visit {host} →
        </a>
      </div>

      {(product.supportUrl || product.privacyUrl) && (
        <nav
          aria-label={`${product.shortName} links`}
          className="flex gap-6 text-xs text-neutral-500"
        >
          {product.supportUrl && (
            <a
              href={product.supportUrl}
              rel="noopener"
              className="hover:text-neutral-300 transition-colors"
            >
              Support
            </a>
          )}
          {product.privacyUrl && (
            <a
              href={product.privacyUrl}
              rel="noopener"
              className="hover:text-neutral-300 transition-colors"
            >
              Privacy
            </a>
          )}
        </nav>
      )}
    </article>
  );
}
