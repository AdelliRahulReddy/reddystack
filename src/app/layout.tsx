import "../styles/globals.css";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import {
  siteConfig,
  siteSeo,
  websiteSchema,
  organizationSchema,
} from "@/data/siteConfig";
import type { Metadata } from "next";
import { Geist_Mono, Manrope } from "next/font/google";

// One face for the whole site (landing-page-design: Manrope, nothing heavier than bold).
const manrope = Manrope({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});



// Monospace only where a code or data face is needed (mostly /admin), never preloaded.
const geistMono = Geist_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-geist-mono",
  preload: false,
});



export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: siteSeo.defaultTitle,
  description: siteSeo.defaultDescription,
  applicationName: siteSeo.siteName,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.ownerName, url: siteConfig.siteUrl }],
  creator: siteConfig.ownerName,
  publisher: siteSeo.siteName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    title: siteSeo.defaultTitle,
    description: siteSeo.defaultDescription,
    siteName: siteSeo.siteName,
    images: [
      {
        url: `${siteConfig.siteUrl}${siteSeo.ogImagePath}`,
        width: 1200,
        height: 630,
        alt: siteSeo.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteSeo.defaultTitle,
    description: siteSeo.defaultDescription,
    creator: siteSeo.creatorHandle,
    images: [`${siteConfig.siteUrl}${siteSeo.ogImagePath}`],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${geistMono.variable}`}
    >
      <head>
        {/* Site-level JSON-LD. Page/entity schemas are injected by their routes. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([websiteSchema, organizationSchema]) }}
        />
      </head>
      <body suppressHydrationWarning>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}

