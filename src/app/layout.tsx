import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { hero } from "@/content";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], variable: "--font-display", axes: ["wdth", "opsz"], display: "swap" });
const body = Instrument_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });
const code = JetBrains_Mono({ subsets: ["latin"], variable: "--font-code", display: "swap" });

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

export const viewport: Viewport = { themeColor: "#080d1c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${code.variable}`}>
      <body>{children}</body>
    </html>
  );
}
