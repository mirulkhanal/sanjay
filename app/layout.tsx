import type { ReactNode } from "react";
import type { Metadata } from "next";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.show,
    template: `%s · ${SITE.show}`,
  },
  description: SITE.description,
  applicationName: SITE.show,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.show,
    title: SITE.show,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.show,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${devanagari.variable}`}>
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
