import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy — Hearthworks",
  description:
    "How Hearthworks, LLC handles information collected through hearthworks.dev.",
};

export default function Privacy() {
  const lastUpdated = "May 11, 2026";

  return (
    <main className="flex-1">
      <article className="px-6 py-16 sm:py-24">
        <div className="max-w-3xl mx-auto space-y-8">
          <header className="space-y-2">
            <p className="text-sm uppercase tracking-wide text-neutral-500">
              Last updated: {lastUpdated}
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Privacy Policy
            </h1>
          </header>

          <section className="space-y-3">
            <p className="text-neutral-300 leading-relaxed">
              This Privacy Policy describes how Hearthworks, LLC
              (&ldquo;Hearthworks,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo;
              or &ldquo;our&rdquo;) handles information in connection with the
              website at hearthworks.dev (the &ldquo;Site&rdquo;). It applies
              only to this Site. Our products and applications, when released,
              will be governed by their own product-specific privacy policies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Information we collect
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              The Site is an informational, marketing-only website. It does
              not require an account, does not host user-generated content,
              and does not knowingly collect personal information from
              visitors. We do not use third-party advertising trackers.
            </p>
            <p className="text-neutral-300 leading-relaxed">
              Our hosting provider may automatically receive standard server
              and request information, including IP address, browser type,
              referring URL, and timestamps, for the purposes of operating,
              securing, and improving the Site. This information is processed
              by our hosting provider on our behalf and is not used to
              identify individuals.
            </p>
            <p className="text-neutral-300 leading-relaxed">
              If you contact us by email, we receive the contents of your
              message and any information you choose to include, and we use
              that information solely to respond to you.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">Cookies</h2>
            <p className="text-neutral-300 leading-relaxed">
              The Site does not set tracking cookies. Our hosting provider may
              use strictly necessary cookies required to operate the Site
              securely.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              How we use information
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              We use the limited information described above to operate and
              secure the Site, respond to inquiries, and improve our
              communications. We do not sell personal information. We do not
              share personal information with third parties except as needed
              to operate the Site (for example, with our hosting and email
              providers) or as required by law.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Children&apos;s privacy
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              The Site is not directed to children under 13 and we do not
              knowingly collect personal information from children through the
              Site. Products we release that are intended for families will
              have their own product-specific privacy policies addressing
              applicable laws, including the Children&apos;s Online Privacy
              Protection Act (COPPA) where it applies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Your choices and rights
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              Depending on where you live, you may have rights regarding any
              personal information we hold about you, including the right to
              request access, correction, or deletion. To exercise these
              rights, or to ask any privacy-related question, contact us at
              the email address below.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Changes to this policy
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              We may update this Privacy Policy from time to time. When we do,
              we will revise the &ldquo;Last updated&rdquo; date at the top of
              this page.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">Contact</h2>
            <p className="text-neutral-300 leading-relaxed">
              Hearthworks, LLC
              <br />
              United States
              <br />
              <a
                href="mailto:hello@hearthworks.dev"
                className="text-neutral-100 underline underline-offset-4 hover:text-white"
              >
                hello@hearthworks.dev
              </a>
            </p>
          </section>

          <div className="pt-4">
            <Link
              href="/"
              className="text-sm text-neutral-400 hover:text-neutral-200 underline underline-offset-4"
            >
              ← Back to home
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
