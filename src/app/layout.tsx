import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import { hero } from "@/content";
import "./globals.css";

const display = Archivo({ subsets: ["latin", "latin-ext"], variable: "--font-display", axes: ["wdth"], display: "swap" });
const text = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-text", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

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

export const viewport: Viewport = { themeColor: "#0d1014" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
