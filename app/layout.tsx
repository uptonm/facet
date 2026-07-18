import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://facet.uptonm.dev";
const title = "Facet — One Crystal, Many Faces";
const description =
  "A scroll-driven WebGL experience that transforms one crystal through particles, portals, and liquid metal.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title,
  description,
  applicationName: "Facet",
  authors: [{ name: "Mike Upton", url: "https://uptonm.dev" }],
  creator: "Mike Upton",
  publisher: "Mike Upton",
  category: "technology",
  keywords: ["Facet", "interactive 3D", "WebGL", "Three.js", "React Three Fiber"],
  manifest: "/manifest.webmanifest",
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Facet",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Facet — one crystal, many faces",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Facet",
  url: siteUrl,
  description,
  creator: {
    "@type": "Person",
    name: "Mike Upton",
    url: "https://uptonm.dev",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
        <head>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
            }}
          />
        </head>
        <body className="min-h-full bg-[#05060a] text-white antialiased">{children}</body>
      </html>
    </ClerkProvider>
  );
}
