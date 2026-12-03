import type { Metadata, Viewport } from "next";
import { Mona_Sans, Geist_Mono } from "next/font/google";
import { hero } from "@/content";
import "./globals.css";

const sans = Mona_Sans({ subsets: ["latin"], variable: "--font-mona", axes: ["wdth"], display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const title = `${hero.name} · ${hero.role}`;
const description = hero.tagline;
const site = "https://mukunthan-portfolio-z7if.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title,
  description,
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image", title, description },
  openGraph: { title, description, type: "website", url: "/", siteName: hero.name },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0e10" },
    { media: "(prefers-color-scheme: light)", color: "#eef0f1" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
