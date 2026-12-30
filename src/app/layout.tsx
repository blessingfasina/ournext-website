import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SiteFooter } from "@/components/SiteFooter";
import { SkipLink } from "@/components/SkipLink";
import "./globals.css";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://joinournext.com"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "OurNext — Shared care, quietly organised",
    template: "%s — OurNext",
  },
  description:
    "OurNext helps families organise care for someone they love — plans, asks for help, people, updates and private files.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/app-icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    url: "https://joinournext.com",
    siteName: "OurNext",
    title: "OurNext — Shared care, quietly organised",
    description:
      "One shared plan for the family and friends helping Mum or Dad. Know what’s happening, know what’s next, and share the load.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "OurNext — Know what’s next for the people you care for.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OurNext — Shared care, quietly organised",
    description:
      "One shared plan for the family and friends helping Mum or Dad. Know what’s happening, know what’s next, and share the load.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className={GeistSans.className}>
        <SkipLink />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
