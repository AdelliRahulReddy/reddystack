import "../styles/globals.css";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import {
  siteConfig,
  siteSeo,
  websiteSchema,
  organizationSchema,
} from "@/data/siteConfig";
import type { Metadata } from "next";
import { Fraunces, Geist_Mono, Gochi_Hand, Inter, Manrope, Space_Mono } from "next/font/google";

// Public site (design B): Fraunces headlines and Inter body preload; labels and notes load after.
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-fraunces",
});
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], display: "swap", variable: "--font-space-mono", preload: false });
const gochi = Gochi_Hand({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-gochi", preload: false });

// /admin keeps Manrope and Geist Mono; neither is preloaded on public pages.
const manrope = Manrope({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
  preload: false,
});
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
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} ${spaceMono.variable} ${gochi.variable} ${manrope.variable} ${geistMono.variable}`}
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

