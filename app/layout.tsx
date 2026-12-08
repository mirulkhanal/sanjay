import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Noto_Sans_Devanagari, Poppins } from "next/font/google";
import { SiteFrame } from "@/components/site-frame";
import { JsonLd } from "@/components/json-ld";
import { SITE } from "@/lib/content";
import { websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "600"],
  variable: "--font-deva",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#000000" },
  ],
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.show} | Podcast host from Kathmandu`,
    template: `%s · ${SITE.show}`,
  },
  description: SITE.metaDescription,
  applicationName: SITE.show,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: "Vyasa Media Network",
  keywords: [...SITE.keywords],
  category: "entertainment",
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.show,
    title: `${SITE.show} | Podcast host from Kathmandu`,
    description: SITE.metaDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE.name}, podcast host from Kathmandu`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: SITE.twitter,
    creator: SITE.twitter,
    title: `${SITE.show} | Podcast host from Kathmandu`,
    description: SITE.metaDescription,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  other: {
    "geo.region": "NP-P3",
    "geo.placename": SITE.city,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={SITE.language} className={`${poppins.variable} ${devanagari.variable}`}>
      <body className={poppins.className}>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <JsonLd data={websiteJsonLd()} />
        <SiteFrame>
          <div id="content">{children}</div>
        </SiteFrame>
      </body>
    </html>
  );
}
