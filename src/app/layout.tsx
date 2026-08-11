import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import { profile } from "@/content/profile";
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
  metadataBase: new URL("https://alexfranky.vercel.app"),
  title: `${profile.brand} — ${profile.title}`,
  description: profile.pitch,
  openGraph: {
    title: `${profile.brand} — ${profile.title}`,
    description: profile.tagline,
    images: [profile.portrait],
    locale: "fr_BJ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
