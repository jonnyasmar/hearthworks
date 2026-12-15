import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms of Use — Hearthworks",
  description:
    "Terms governing the use of the Hearthworks, LLC website at hearthworks.dev.",
};

export default function Terms() {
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
              Terms of Use
            </h1>
          </header>

          <section className="space-y-3">
            <p className="text-neutral-300 leading-relaxed">
              These Terms of Use (&ldquo;Terms&rdquo;) govern your access to
              and use of the website at hearthworks.dev (the &ldquo;Site&rdquo;),
              operated by Hearthworks, LLC (&ldquo;Hearthworks,&rdquo;
              &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). By
              accessing or using the Site, you agree to be bound by these
              Terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              About the Site
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              The Site is an informational, marketing website describing
              Hearthworks and the products we are building. It does not
              provide an account or service. Any products or applications we
              release will be governed by their own separate terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Acceptable use
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              You agree to use the Site only for lawful purposes. You agree
              not to (a) attempt to gain unauthorized access to the Site or
              its underlying systems, (b) interfere with the operation or
              security of the Site, (c) use the Site to transmit malicious
              code, or (d) use automated means to scrape or harvest content
              from the Site in a way that imposes an unreasonable load on our
              infrastructure.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Intellectual property
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              All content on the Site, including text, graphics, logos,
              product names, and the &ldquo;Hearthworks&rdquo; and &ldquo;House
              Cup&rdquo; names, is owned by Hearthworks, LLC or its licensors
              and is protected by United States and international copyright,
              trademark, and other intellectual property laws. You may not
              copy, reproduce, distribute, or create derivative works from
              Site content without our prior written permission, except for
              your personal, non-commercial reference.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              External links
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              The Site may contain links to third-party websites or services
              that are not owned or controlled by Hearthworks. We are not
              responsible for the content, policies, or practices of any
              third-party site or service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              No warranties
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              The Site is provided on an &ldquo;as is&rdquo; and &ldquo;as
              available&rdquo; basis. To the maximum extent permitted by law,
              Hearthworks disclaims all warranties, express or implied,
              including warranties of merchantability, fitness for a
              particular purpose, and non-infringement. We do not warrant that
              the Site will be uninterrupted, error-free, or free of harmful
              components.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Limitation of liability
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              To the maximum extent permitted by law, Hearthworks and its
              members, officers, employees, and agents will not be liable for
              any indirect, incidental, special, consequential, or punitive
              damages, or any loss of profits or revenues, arising out of or
              in connection with your use of the Site.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Changes to these Terms
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              We may update these Terms from time to time. When we do, we
              will revise the &ldquo;Last updated&rdquo; date at the top of
              this page. Your continued use of the Site after changes become
              effective constitutes your acceptance of the updated Terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Governing law
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              These Terms are governed by the laws of the United States and
              the state in which Hearthworks, LLC is organized, without regard
              to its conflict of law principles.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">Contact</h2>
            <p className="text-neutral-300 leading-relaxed">
              Questions about these Terms can be sent to{" "}
              <a
                href="mailto:hello@hearthworks.dev"
                className="text-neutral-100 underline underline-offset-4 hover:text-white"
              >
                hello@hearthworks.dev
              </a>
              .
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
