import Link from "next/link";

export default function Home() {
  return (
    <main className="flex-1">
      <section className="relative overflow-hidden px-6 pt-24 pb-20 sm:pt-32 sm:pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute left-1/2 top-0 h-[480px] w-[640px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
        </div>

        <div className="max-w-3xl mx-auto text-center space-y-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-950/60 px-3 py-1 text-xs font-medium uppercase tracking-wider text-neutral-400">
            <span className="size-1.5 rounded-full bg-amber-500" />
            Independent software studio · United States
          </p>
          <h1 className="text-5xl sm:text-7xl font-semibold tracking-tight">
            Hearthworks
          </h1>
          <p className="text-lg sm:text-xl text-neutral-400 max-w-xl mx-auto leading-relaxed">
            We design, build, and operate our own software — funded by the
            work, made for the long-term, and shaped by the people who use it.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-neutral-500">
            <a
              href="#work"
              className="hover:text-neutral-200 transition-colors"
            >
              What we&apos;re building →
            </a>
            <a
              href="#contact"
              className="hover:text-neutral-200 transition-colors"
            >
              Get in touch →
            </a>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="relative px-6 py-20 border-t border-neutral-900"
        aria-labelledby="about-heading"
      >
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="text-xs font-medium uppercase tracking-wider text-amber-500/80">
            About
          </p>
          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl font-semibold tracking-tight"
          >
            A studio that builds for itself first.
          </h2>
          <div className="space-y-4 text-neutral-300 leading-relaxed">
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

      <section
        id="principles"
        className="relative px-6 py-20 border-t border-neutral-900"
        aria-labelledby="principles-heading"
      >
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-wider text-amber-500/80">
              How we work
            </p>
            <h2
              id="principles-heading"
              className="text-3xl sm:text-4xl font-semibold tracking-tight"
            >
              Three things we believe.
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-lg border border-neutral-900 bg-neutral-950/40 p-6 space-y-2">
              <p className="text-sm font-medium text-amber-500/90">01</p>
              <h3 className="text-lg font-medium text-neutral-100">
                Use what we make
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Every product we ship is one we use ourselves. If we
                wouldn&apos;t reach for it on a regular day, it isn&apos;t
                ready.
              </p>
            </div>
            <div className="rounded-lg border border-neutral-900 bg-neutral-950/40 p-6 space-y-2">
              <p className="text-sm font-medium text-amber-500/90">02</p>
              <h3 className="text-lg font-medium text-neutral-100">
                Independence by design
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                We&apos;re funded by our work. No clients, no investors —
                just a small studio answering to the people who pay for our
                software.
              </p>
            </div>
            <div className="rounded-lg border border-neutral-900 bg-neutral-950/40 p-6 space-y-2">
              <p className="text-sm font-medium text-amber-500/90">03</p>
              <h3 className="text-lg font-medium text-neutral-100">
                Built to last
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                We&apos;d rather support a small product for ten years than
                launch a new one every quarter. Durability is a feature.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="work"
        className="relative px-6 py-20 border-t border-neutral-900"
        aria-labelledby="work-heading"
      >
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-wider text-amber-500/80">
              What we&apos;re building
            </p>
            <h2
              id="work-heading"
              className="text-3xl sm:text-4xl font-semibold tracking-tight"
            >
              Current work
            </h2>
          </div>

          <article className="rounded-xl border border-neutral-900 bg-gradient-to-b from-neutral-950/80 to-neutral-950/40 p-8 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-2xl font-semibold tracking-tight text-neutral-100">
                House Cup
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-400">
                <span className="size-1.5 rounded-full bg-amber-400" />
                In development
              </span>
            </div>
            <p className="text-sm uppercase tracking-wide text-neutral-500">
              Family · iOS, Android, and the web
            </p>
            <p className="text-neutral-300 leading-relaxed">
              House Cup is a family point system for tracking children&apos;s
              behavior, chores, and achievements. Parents define what matters
              in their household, kids see their progress on a friendly
              scoreboard, and the whole family gets a shared, lightweight way
              to celebrate the everyday wins. We&apos;re currently preparing
              the first release for the App Store, Google Play, and the web.
            </p>
            <ul className="grid gap-2 sm:grid-cols-2 text-sm text-neutral-400">
              <li className="flex items-start gap-2">
                <span className="mt-1 size-1 shrink-0 rounded-full bg-neutral-600" />
                Configurable point rules per family
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 size-1 shrink-0 rounded-full bg-neutral-600" />
                Kid-friendly progress views
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 size-1 shrink-0 rounded-full bg-neutral-600" />
                Multi-parent and caregiver support
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 size-1 shrink-0 rounded-full bg-neutral-600" />
                Designed with COPPA in mind
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section
        id="contact"
        className="relative px-6 py-20 border-t border-neutral-900"
        aria-labelledby="contact-heading"
      >
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="text-xs font-medium uppercase tracking-wider text-amber-500/80">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl font-semibold tracking-tight"
          >
            Say hello.
          </h2>
          <p className="text-neutral-300 leading-relaxed">
            For questions, partnership inquiries, press, support, or anything
            else, we&apos;d love to hear from you.
          </p>
          <div className="rounded-lg border border-neutral-900 bg-neutral-950/40 p-6 space-y-3">
            <dl className="space-y-3 text-sm">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                <dt className="w-24 text-neutral-500 uppercase tracking-wider text-xs font-medium">
                  Email
                </dt>
                <dd>
                  <a
                    href="mailto:hello@hearthworks.dev"
                    className="text-neutral-100 underline underline-offset-4 hover:text-white"
                  >
                    hello@hearthworks.dev
                  </a>
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                <dt className="w-24 text-neutral-500 uppercase tracking-wider text-xs font-medium">
                  Entity
                </dt>
                <dd className="text-neutral-300">Hearthworks, LLC</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                <dt className="w-24 text-neutral-500 uppercase tracking-wider text-xs font-medium">
                  Location
                </dt>
                <dd className="text-neutral-300">United States</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <footer className="border-t border-neutral-900 px-6 py-10">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>
            © {new Date().getFullYear()} Hearthworks, LLC. All rights
            reserved.
          </p>
          <nav className="flex gap-6" aria-label="Legal">
            <Link
              href="/privacy"
              className="hover:text-neutral-300 transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="hover:text-neutral-300 transition-colors"
            >
              Terms
            </Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
