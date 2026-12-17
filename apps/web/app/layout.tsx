import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "./site";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

const DESCRIPTION =
  "32 zero-dependency React + SVG/CSS loading spinners and AI agent indicators you copy as a single .tsx file. No npm install, accessible by default, inherits currentColor.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — 32 Copy-Paste React & SVG Loading Components`,
    template: `%s — ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  keywords: [
    "react loaders",
    "react loading spinner",
    "svg loader react",
    "css loaders react",
    "copy paste react components",
    "zero dependency spinner",
    "tailwind loading spinner",
    "ai agent loading indicator",
    "just loaders",
  ],
  alternates: {
    canonical: "/",
  },
  other: {
    "scrolllaunch-verify": "df4bbf445dd450e02d0edeb411cb8cee",
  },
  openGraph: {
    title: `${SITE_NAME} — 32 Copy-Paste React & SVG Loading Components`,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — 32 copy-paste React and SVG loading components`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — 32 Copy-Paste React & SVG Loading Components`,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: "#e4e3de",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
