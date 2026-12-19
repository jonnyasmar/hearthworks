import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";
import { SITE_DESCRIPTION } from "./products";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neutral-950 text-neutral-100">
        <header className="w-full px-6 pt-6 sm:pt-8">
          <div className="mx-auto flex max-w-5xl items-center">
            <Link href="/" aria-label="Hearthworks home">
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
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
