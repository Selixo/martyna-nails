import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import { site } from "@/config/site";
import { JsonLd } from "@/features/seo/json-ld";
import { localBusinessJsonLd } from "@/features/seo/local-business";
import "./globals.css";

// Polish letters (ą, ę, ł, ż…) live in latin-ext, so both subsets are needed.
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin", "latin-ext"],
});

// Fraunces trimmed by scripts/subset-fraunces.py: optical size fixed at 72 and weights 300–500,
// half the bytes of the Google version. Basic Latin and Polish letters are split like Google does,
// so both files load only where their characters appear.
const frauncesLatin = localFont({
  src: [
    { path: "./fonts/fraunces-latin-normal.woff2", weight: "300 500", style: "normal" },
    { path: "./fonts/fraunces-latin-italic.woff2", weight: "300 500", style: "italic" },
  ],
  variable: "--font-fraunces-latin",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
  adjustFontFallback: false,
});

const frauncesExt = localFont({
  src: [
    { path: "./fonts/fraunces-latin-ext-normal.woff2", weight: "300 500", style: "normal" },
    { path: "./fonts/fraunces-latin-ext-italic.woff2", weight: "300 500", style: "italic" },
  ],
  variable: "--font-fraunces-ext",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
  adjustFontFallback: "Times New Roman",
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
    <html
      lang="pl"
      className={`${geist.variable} ${frauncesLatin.variable} ${frauncesExt.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        {children}
        <JsonLd data={localBusinessJsonLd()} />
      </body>
    </html>
  );
}
