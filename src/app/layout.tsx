import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import { site } from "@/config/site";
import { JsonLd } from "@/features/seo/json-ld";
import { localBusinessJsonLd } from "@/features/seo/local-business";
import "./globals.css";

// Polish letters (ą, ę, ł, ż…) live in latin-ext, so both subsets are needed.
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin", "latin-ext"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
});

const defaultTitle = `${site.name} · stylizacja paznokci w Klenicy`;

// Icons, the share image and the manifest come from files in src/app
// (icon.svg, favicon.ico, apple-icon.png, opengraph-image.png, manifest.ts).
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    url: "/",
    title: defaultTitle,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
  },
  robots: site.indexable
    ? {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large" },
      }
    : { index: false, follow: false },
  formatDetection: { telephone: false, address: false, email: false },
  category: "beauty",
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: site.colors.background,
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={`${geist.variable} ${cormorant.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        {children}
        <JsonLd data={localBusinessJsonLd()} />
      </body>
    </html>
  );
}
