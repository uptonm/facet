import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Canonical production origin. Override with NEXT_PUBLIC_SITE_URL if you fork
// this to your own domain; the default is the live deployment so OG/Twitter
// cards and the canonical URL resolve to the custom domain, not *.vercel.app.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://facet.uptonm.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: "facet — one crystal, many faces",
  description:
    "A Three.js portfolio starter: a scroll-driven journey through four phases of matter — crystal, particles, portals, and liquid metal. Built with Next.js, React Three Fiber, and Bun.",
  openGraph: {
    title: "facet — one crystal, many faces",
    description: "A scroll-driven Three.js portfolio starter in four phases of matter.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "facet — one crystal, many faces",
    description: "A scroll-driven Three.js portfolio starter in four phases of matter.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#05060a] text-white antialiased">{children}</body>
    </html>
  );
}
