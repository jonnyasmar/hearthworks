import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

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
  description:
    "Hearthworks, LLC is a United States–based independent software studio. We design, build, and operate our own web and mobile products end-to-end.",
  applicationName: "Hearthworks",
  authors: [{ name: "Hearthworks, LLC" }],
  creator: "Hearthworks, LLC",
  publisher: "Hearthworks, LLC",
  openGraph: {
    type: "website",
    url: "https://hearthworks.dev",
    siteName: "Hearthworks",
    title: "Hearthworks — Independent software studio",
    description:
      "Hearthworks, LLC is a United States–based independent software studio. We design, build, and operate our own web and mobile products end-to-end.",
  },
  twitter: {
    card: "summary",
    title: "Hearthworks — Independent software studio",
    description:
      "Hearthworks, LLC is a United States–based independent software studio. We design, build, and operate our own web and mobile products end-to-end.",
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
        {children}
      </body>
    </html>
  );
}
