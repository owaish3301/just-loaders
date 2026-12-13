import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Just Loaders",
  description:
    "32 zero-dependency React loaders you copy as a single file. Color inherits from surrounding text.",
  openGraph: {
    title: "Just Loaders",
    description:
      "32 zero-dependency React loaders you copy as a single file. Color inherits from surrounding text.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Just Loaders",
    description:
      "32 zero-dependency React loaders you copy as a single file. Color inherits from surrounding text.",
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
