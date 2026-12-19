import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { HeroMark } from "./components/hero-mark";
import { JsonLd } from "./components/json-ld";
import { ProductCard } from "./components/product-card";
import { CONTACT_EMAIL, visibleProducts } from "./products";
import { homeJsonLd } from "./structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Sparks rising from behind the hero mark: horizontal start, size, duration,
// delay and drift. Fixed values keep the server render deterministic.
const SPARKS = [
  { x: "28%", s: "5px", t: "5.2s", d: "0s", dx: "-18px" },
  { x: "44%", s: "4px", t: "4.4s", d: "1.6s", dx: "10px" },
  { x: "58%", s: "6px", t: "5.8s", d: "0.8s", dx: "22px" },
  { x: "70%", s: "4px", t: "4.8s", d: "2.9s", dx: "-8px" },
  { x: "36%", s: "3px", t: "6.2s", d: "3.7s", dx: "16px" },
];

const PRINCIPLES = [
  {
    title: "Use what we make",
    body: "Every product we ship is one we use ourselves. If we wouldn’t reach for it on a regular day, it isn’t ready.",
  },
  {
    title: "Independence by design",
    body: "We’re funded by our work. No clients, no investors — just a small studio answering to the people who pay for our software.",
  },
  {
    title: "Built to last",
    body: "We’d rather support a small product for ten years than launch a new one every quarter. Durability is a feature.",
  },
];

const eyebrow =
  "inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-glow";

export default function Home() {
  return (
    <main className="flex-1 overflow-x-clip">
      <JsonLd data={homeJsonLd()} />

      {/* Hero ------------------------------------------------------------ */}
      <section className="relative px-5 pb-10 pt-6 sm:px-8 sm:pb-16 sm:pt-12">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-32 bottom-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[620px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(242,106,28,0.20),rgba(242,106,28,0.06)_55%,transparent)] lg:left-[72%]" />
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div className="relative isolate mx-auto w-full max-w-[260px] sm:max-w-[320px] lg:order-2 lg:max-w-[440px]">
            <div
              aria-hidden
              className="absolute inset-[12%] -z-10 rounded-full bg-flame/25 blur-3xl"
            />
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
              {SPARKS.map((s) => (
                <span
                  key={s.x + s.d}
                  className="spark"
                  style={
                    {
                      "--x": s.x,
                      "--s": s.s,
                      "--t": s.t,
                      "--d": s.d,
                      "--dx": s.dx,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
            <HeroMark className="h-auto w-full drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)]" />
          </div>

          <div className="text-center lg:order-1 lg:text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/70 px-3.5 py-1.5 text-[0.8125rem] font-medium text-neutral-300">
              <span className="size-1.5 rounded-full bg-gear shadow-[0_0_8px_2px_rgba(245,158,11,0.6)]" />
              Independent software studio · United States
            </p>
            <h1 className="mt-6 text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.02em] text-cream sm:text-6xl lg:text-[4.5rem]">
              Small software, made{" "}
              <span className="relative inline-block whitespace-nowrap text-flame">
                by hand
                <svg
                  aria-hidden
                  viewBox="0 0 200 16"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1.5 left-0 h-3 w-full text-gear"
                >
                  <path
                    d="M3 11 C 40 3, 70 14, 104 7 S 170 3, 197 9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              , tended for years.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-neutral-300 sm:text-xl lg:mx-0">
              We design, build, and operate our own software — funded by the
              work, made for the long-term, and shaped by the people who use
              it.
            </p>
            <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="#products"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-flame px-6 font-semibold text-neutral-950 shadow-[0_8px_30px_-6px_rgba(242,106,28,0.65)] transition-[background-color,transform] hover:bg-glow active:scale-[0.98]"
              >
                See what we make
                <span aria-hidden>→</span>
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center rounded-full border border-neutral-700 bg-neutral-900/60 px-6 font-semibold text-cream transition-colors hover:border-gear/60"
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About ----------------------------------------------------------- */}
      <section
        id="about"
        className="scroll-mt-6 px-5 py-10 sm:px-8 sm:py-16"
        aria-labelledby="about-heading"
      >
        <div className="mx-auto grid max-w-6xl gap-6 rounded-[2rem] border border-neutral-800 bg-gradient-to-br from-neutral-900 to-neutral-900/40 p-6 sm:p-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14 lg:p-14">
          <div className="space-y-4">
            <p className={eyebrow}>About</p>
            <h2
              id="about-heading"
              className="text-[2rem] font-semibold leading-[1.08] tracking-tight text-cream sm:text-5xl"
            >
              A studio that builds for itself first.
            </h2>
          </div>
          <div className="space-y-4 text-[1.0625rem] leading-relaxed text-neutral-200 lg:pt-10">
            <p>
              Hearthworks, LLC is a United States–based independent software
              studio. We design, build, and operate web and mobile
              applications end-to-end — funded by the work itself, not by
              clients. We build for ourselves first, because the best software
              tends to come from teams who use what they make every day.
            </p>
            <p>
              We&apos;re a small group, and we plan to stay that way. Our work
              is intentionally narrow: a handful of products we care about,
              built carefully, and supported for the long-term by the people
              who made them.
            </p>
          </div>
        </div>
      </section>

      {/* Principles ------------------------------------------------------ */}
      <section
        id="principles"
        className="scroll-mt-6 px-5 py-10 sm:px-8 sm:py-16"
        aria-labelledby="principles-heading"
      >
        <div className="mx-auto max-w-6xl space-y-8 sm:space-y-10">
          <div className="space-y-4">
            <p className={eyebrow}>How we work</p>
            <h2
              id="principles-heading"
              className="text-[2rem] font-semibold leading-[1.08] tracking-tight text-cream sm:text-5xl"
            >
              Three things we believe.
            </h2>
          </div>

          <ol className="grid gap-4 sm:gap-5 md:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <li
                key={p.title}
                className="relative rounded-[1.75rem] border border-neutral-800 bg-neutral-900/60 p-6 sm:p-7"
              >
                <div className="flex items-center gap-4 md:block">
                <span
                  aria-hidden
                  className="font-display flex size-11 shrink-0 items-center justify-center rounded-2xl bg-flame/15 text-xl font-semibold text-glow ring-1 ring-flame/25 [font-variation-settings:'SOFT'_100]"
                >
                  {i + 1}
                </span>
                <h3 className="text-xl font-semibold text-cream md:mt-5">
                  {p.title}
                </h3>
                </div>
                <p className="mt-3 leading-relaxed text-neutral-300 md:mt-2">
                  {p.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Products -------------------------------------------------------- */}
      <section
        id="products"
        className="scroll-mt-6 px-5 py-10 sm:px-8 sm:py-16"
        aria-labelledby="products-heading"
      >
        <div className="mx-auto max-w-6xl space-y-8 sm:space-y-10">
          <div className="space-y-4">
            <p className={eyebrow}>What we make</p>
            <h2
              id="products-heading"
              className="text-[2rem] font-semibold leading-[1.08] tracking-tight text-cream sm:text-5xl"
            >
              Our products
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact --------------------------------------------------------- */}
      <section
        id="contact"
        className="scroll-mt-6 px-5 pb-12 pt-16 sm:px-8 sm:pb-20 sm:pt-24"
        aria-labelledby="contact-heading"
      >
        <div className="relative mx-auto max-w-6xl">
          {/* The mascot peeks over the card's edge, eyeing the address. */}
          <Image
            src="/mark.svg"
            alt=""
            width={96}
            height={96}
            unoptimized
            loading="lazy"
            className="absolute -top-11 left-6 z-10 size-20 -rotate-12 drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] sm:-top-14 sm:left-12 sm:size-24"
          />
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-flame/30 bg-gradient-to-br from-[#3a1a0b] via-neutral-900 to-neutral-900 px-6 pb-8 pt-14 sm:px-12 sm:pb-12 sm:pt-16">
            <div
              aria-hidden
              className="absolute -bottom-32 -right-24 -z-10 size-96 rounded-full bg-flame/20 blur-3xl"
            />
            <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
              <div className="space-y-4">
                <p className={eyebrow}>Contact</p>
                <h2
                  id="contact-heading"
                  className="text-[2.5rem] font-semibold leading-[1.02] tracking-tight text-cream sm:text-6xl"
                >
                  Say hello.
                </h2>
                <p className="max-w-lg text-[1.0625rem] leading-relaxed text-neutral-200">
                  For questions, partnership inquiries, press, support, or
                  anything else, we&apos;d love to hear from you.
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="!mt-7 inline-flex h-13 max-w-full items-center gap-2 rounded-full bg-cream px-6 text-base font-semibold text-neutral-950 transition-[background-color,transform] hover:bg-white active:scale-[0.98] sm:text-lg"
                >
                  <span className="truncate">{CONTACT_EMAIL}</span>
                  <span aria-hidden>→</span>
                </a>
              </div>
              <dl className="divide-y divide-neutral-800 rounded-2xl border border-neutral-800 bg-neutral-950/50 text-[0.9375rem]">
                <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="text-neutral-400">Entity</dt>
                  <dd className="text-cream">Hearthworks, LLC</dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="text-neutral-400">Location</dt>
                  <dd className="text-cream">United States</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
