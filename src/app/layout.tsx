import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import { profile } from "@/content/profile";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${profile.brand} — ${profile.title} | Portfolio officiel, Cotonou`,
  description: profile.pitch,
  keywords: [
    profile.name,
    profile.brand,
    "développeur full stack Bénin",
    "Next.js Cotonou",
    "GenIA",
    "freelance développeur",
    profile.org,
  ],
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  robots: { index: true, follow: true },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: `${profile.brand} — ${profile.title}`,
    description: profile.tagline,
    url: SITE_URL,
    siteName: `${profile.brand} Portfolio`,
    locale: "fr_BJ",
    type: "website",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: `${profile.name} — ${profile.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.brand} — ${profile.title}`,
    description: profile.tagline,
    images: ["/images/og-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable} h-full`}>
      <head>
        <JsonLd />
      </head>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
