import Image from "next/image";
import type { CSSProperties } from "react";
import { SHOW_GOOGLE_PLAY, type Product } from "../products";

export function ProductCard({ product }: { product: Product }) {
  const headingId = `product-${product.id}`;
  const host = new URL(product.url).host;

  return (
    <article
      id={product.id}
      aria-labelledby={headingId}
      style={{ "--accent": product.accent } as CSSProperties}
      className="group relative isolate flex flex-col overflow-hidden rounded-[2rem] border border-neutral-800 bg-neutral-900/70 p-6 transition-colors hover:border-[color-mix(in_oklab,var(--accent)_45%,transparent)] sm:p-8"
    >
      {/* The product's own colour, glowing up from the corner like a coal. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-20 -z-10 size-64 rounded-full opacity-[0.18] blur-3xl transition-opacity duration-500 group-hover:opacity-30"
        style={{ background: "var(--accent)" }}
      />

      <div className="flex items-center gap-4">
        {product.icon && (
          <Image
            src={product.icon}
            alt=""
            width={64}
            height={64}
            unoptimized
            loading="lazy"
            className="size-16 shrink-0 rounded-[22%] shadow-lg shadow-black/40 ring-1 ring-white/10"
          />
        )}
        <div className="min-w-0 space-y-1">
          <h3
            id={headingId}
            className="text-2xl font-semibold leading-tight tracking-tight text-cream sm:text-[1.75rem]"
          >
            {product.name}
          </h3>
          <p className="text-sm text-neutral-400">{product.eyebrow}</p>
        </div>
      </div>

      <p className="mt-5 text-[1.0625rem] leading-relaxed text-neutral-200">
        {product.tagline}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
        {product.appStoreUrl && (
          <a
            href={product.appStoreUrl}
            rel="noopener"
            aria-label={`Download ${product.shortName} on the App Store`}
            className="rounded-lg"
          >
            <Image
              src="/stores/app-store.svg"
              alt="Download on the App Store"
              width={120}
              height={40}
              unoptimized
              className="h-10 w-auto"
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
            className="rounded-lg"
          >
            <Image
              src="/stores/google-play.svg"
              alt="Get it on Google Play"
              width={135}
              height={40}
              unoptimized
              className="h-10 w-auto"
            />
          </a>
        )}
        <a
          href={product.url}
          rel="noopener"
          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-neutral-700 bg-neutral-950/50 px-4 text-sm font-medium text-cream transition-colors hover:border-[var(--accent)]"
        >
          {host}
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </a>
      </div>

      {(product.supportUrl || product.privacyUrl) && (
        <nav
          aria-label={`${product.shortName} links`}
          className="mt-5 flex gap-5 text-sm text-neutral-400"
        >
          {product.supportUrl && (
            <a
              href={product.supportUrl}
              rel="noopener"
              className="underline-offset-4 transition-colors hover:text-cream hover:underline"
            >
              Support
            </a>
          )}
          {product.privacyUrl && (
            <a
              href={product.privacyUrl}
              rel="noopener"
              className="underline-offset-4 transition-colors hover:text-cream hover:underline"
            >
              Privacy
            </a>
          )}
        </nav>
      )}
    </article>
  );
}
