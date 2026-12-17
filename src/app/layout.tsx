import type { Metadata, Viewport } from "next";
import { Geist_Mono, IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ContourBackground } from "@/components/shared/contour-background";
import { JsonLd } from "@/components/shared/json-ld";
import { siteConfig, siteUrl } from "@/config/site";
import {
  defaultTitle,
  keywords,
  locale,
  ogImage,
  siteJsonLd,
  siteTitle,
} from "@/lib/seo";
import "./globals.css";

// IBM Plex Sans: body text and UI. Source Serif 4: display headlines.
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Base for every relative URL below (canonical links, share images).
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteTitle}`,
  },
  description: siteConfig.description,
  applicationName: siteTitle,
  keywords,
  authors: [
    {
      name: `${siteConfig.organizer.department}, NIT Rourkela`,
      url: siteConfig.links.department,
    },
  ],
  creator: `${siteConfig.organizer.department}, NIT Rourkela`,
  publisher: siteConfig.organizer.institute,
  category: "Conference",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteTitle,
    locale,
    url: "/",
    title: defaultTitle,
    description: siteConfig.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
    images: [{ url: ogImage.url, alt: ogImage.alt }],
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
  // Stop phones from turning dates and numbers into tap-to-call links.
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
  // Paste the codes from Google Search Console / Bing Webmaster Tools here.
  // verification: { google: "", other: { "msvalidate.01": "" } },
};

export const viewport: Viewport = {
  themeColor: "#641c2b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${plexSans.variable} ${sourceSerif.variable} ${geistMono.variable} h-full antialiased motion-safe:scroll-smooth`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={siteJsonLd} />
        <Navbar />
        {/* Clip sideways: cards that slide in from the left/right must not widen the page */}
        <main className="relative isolate flex-1 overflow-x-clip">
          <ContourBackground />
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
