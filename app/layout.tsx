import type { Metadata, Viewport } from "next";
import { Figtree, Fraunces } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";
import { SITE_DESCRIPTION } from "./products";

// Headings: Fraunces with its SOFT axis, a warm display face whose rounded
// terminals sit well beside the Groove wordmark. Body: Figtree, a clean,
// friendly sans that stays readable at small sizes on phones.
const heading = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
  axes: ["SOFT"],
  display: "swap",
});

const body = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#170e09",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://hearthworks.dev"),
  title: {
    default: "Hearthworks — Independent software studio",
    template: "%s — Hearthworks",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Hearthworks",
  authors: [{ name: "Hearthworks, LLC" }],
  creator: "Hearthworks, LLC",
  publisher: "Hearthworks, LLC",
  openGraph: {
    type: "website",
    url: "https://hearthworks.dev",
    siteName: "Hearthworks",
    title: "Hearthworks — Independent software studio",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Hearthworks — Independent software studio",
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-neutral-950 text-neutral-100">
        <header className="relative z-10 w-full px-5 pt-5 sm:px-8 sm:pt-7">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
            <Link
              href="/"
              aria-label="Hearthworks home"
              className="rounded-xl"
            >
              <Image
                src="/hearthworks-lockup.svg"
                alt="Hearthworks"
                width={870}
                height={238}
                unoptimized
                priority
                className="h-9 w-auto sm:h-11"
              />
            </Link>
            <nav aria-label="Main" className="flex items-center gap-1 text-sm">
              <Link
                href="/#products"
                className="hidden rounded-full px-3 py-2 text-neutral-300 transition-colors hover:text-cream sm:block"
              >
                Products
              </Link>
              <Link
                href="/#about"
                className="hidden rounded-full px-3 py-2 text-neutral-300 transition-colors hover:text-cream sm:block"
              >
                About
              </Link>
              <Link
                href="/#contact"
                className="rounded-full border border-neutral-700 bg-neutral-900/70 px-4 py-2 font-medium text-cream transition-colors hover:border-gear/60 hover:bg-neutral-800"
              >
                Say hello
              </Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="px-5 pb-10 pt-4 sm:px-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-neutral-800/80 pt-8 text-sm text-neutral-400 sm:flex-row">
            <div className="flex items-center gap-3">
              <Image
                src="/mark.svg"
                alt=""
                width={28}
                height={28}
                unoptimized
                className="size-7"
              />
              <p>
                © {new Date().getFullYear()} Hearthworks, LLC. All rights
                reserved.
              </p>
            </div>
            <nav className="flex gap-6" aria-label="Legal">
              <Link
                href="/privacy"
                className="transition-colors hover:text-cream"
              >
                Privacy
              </Link>
              <Link href="/terms" className="transition-colors hover:text-cream">
                Terms
              </Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
