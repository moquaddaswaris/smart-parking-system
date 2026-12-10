import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import SkipLink from "@/components/SkipLink";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://visionpark.sntrgipt.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "VisionPark · RGIPT Smart Parking",
    template: "%s | VisionPark · RGIPT",
  },
  description:
    "Live 19-bay smart parking monitor for RGIPT Campus Courtyard behind the Admin Building & RG Plaza. Track real-time availability across Zone 1 (P01–P07) and Zone 2 (P08–P19).",
  applicationName: "VisionPark",
  keywords: [
    "VisionPark",
    "RGIPT Smart Parking",
    "RGIPT parking",
    "S&T Council RGIPT",
    "RG Plaza parking",
    "smart campus parking",
    "Rajiv Gandhi Institute of Petroleum Technology",
    "Jais Amethi",
  ],
  authors: [
    { name: "S&T Council, RGIPT", url: SITE_URL },
    { name: "Moquaddas Waris", url: "https://moquaddaswaris.me" },
    { name: "Jitesh Saagar", url: "https://jiteshsaagar.me" },
    { name: "Arin Kumar", url: "https://arinkumar.me" },
  ],
  creator: "S&T Council, RGIPT",
  publisher: "S&T Council, RGIPT",
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    siteName: "VisionPark · RGIPT Smart Parking",
    title: "VisionPark · RGIPT Smart Campus Parking",
    description:
      "Real-time 19-bay parking availability map for RGIPT Campus Courtyard behind Admin Building & RG Plaza.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "VisionPark · RGIPT Smart Parking Logo and Campus Availability Monitor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VisionPark · RGIPT Smart Parking",
    description:
      "Live 19-bay courtyard parking availability monitor for RGIPT Campus.",
    images: ["/og-image.png"],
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
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "VisionPark",
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
  themeColor: "#f8f4ee",
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "VisionPark · RGIPT Smart Parking",
      url: `${SITE_URL}/`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      description:
        "Live 19-bay smart parking monitor for RGIPT Campus Courtyard behind Admin Building & RG Plaza.",
      image: `${SITE_URL}/og-image.png`,
      creator: {
        "@type": "Organization",
        name: "S&T Council, RGIPT",
      },
    },
    {
      "@type": "ParkingFacility",
      name: "RGIPT Courtyard Smart Parking Lot",
      url: `${SITE_URL}/`,
      openingHours: "Mo-Su 00:00-23:59",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Behind Admin Building & RG Plaza, RGIPT",
        addressLocality: "Jais, Amethi",
        addressRegion: "UP",
        postalCode: "229304",
        addressCountry: "IN",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased light`}>
      <body>
        <SkipLink />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </body>
    </html>
  );
}
