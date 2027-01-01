import type { Metadata, Viewport } from "next";
import { FONT_VARIABLES } from "@/lib/fonts";
import { getSiteUrl } from "@/lib/site-config";
import "./globals.css";

const SITE_URL = getSiteUrl();
const SITE_TITLE = "River Flood Early Warning Digital Twin | AegisFlood";
const SITE_DESCRIPTION =
  "Simulate a 5-node river basin in your browser: Kalman-filtered water levels, flood wave forecasts up to 2 hours ahead, and evacuation routes that avoid floods.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#080808",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | AegisFlood",
  },
  description: SITE_DESCRIPTION,
  applicationName: "AegisFlood",
  authors: [{ name: "Tanish Poddar", url: "https://tanisheesh.in" }],
  creator: "Tanish Poddar",
  publisher: "Tanish Poddar",
  keywords: [
    "AegisFlood",
    "Smart Flood Monitoring System",
    "IoT Early Warning System",
    "Hydrological Digital Twin",
    "1D Kalman Filter Edge Computing",
    "Saint-Venant Kinematic Wave",
    "Dijkstra Evacuation Routing",
    "ESP32-S3 LoRaWAN Flood Sensor",
    "SX1276 865MHz Mesh",
    "Tanish Poddar",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "AegisFlood",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: "@tanisheeshh",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  category: "technology",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AegisFlood",
  operatingSystem: "Web, ESP32-S3 RTOS, Linux, Windows, macOS",
  applicationCategory: "DeveloperApplication",
  url: SITE_URL,
  author: [
    {
      "@type": "Person",
      name: "Tanish Poddar",
      url: "https://tanisheesh.in",
    },
  ],
  description:
    "Interactive 5-Node River Basin Hydrological Digital Twin, In-Browser Edge Kalman Filter Patcher, and Dynamic Dijkstra Community Early Warning System.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={FONT_VARIABLES}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-screen overflow-x-hidden antialiased selection:bg-[#ff4d00] selection:text-black">
        {children}
      </body>
    </html>
  );
}
