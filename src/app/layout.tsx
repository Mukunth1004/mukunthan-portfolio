import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { hero } from "@/content";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-display", display: "swap" });
const text = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-text", weight: ["400", "500", "600"], display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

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

export const viewport: Viewport = { themeColor: "#06080b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
