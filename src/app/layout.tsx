import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Spline_Sans_Mono } from "next/font/google";
import { hero } from "@/content";
import "./globals.css";

const text = Schibsted_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-text", display: "swap" });
const code = Spline_Sans_Mono({ subsets: ["latin"], variable: "--font-code", display: "swap" });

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
    { media: "(prefers-color-scheme: dark)", color: "#0f1218" },
    { media: "(prefers-color-scheme: light)", color: "#fcfcfd" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${text.variable} ${code.variable}`}>
      <body>{children}</body>
    </html>
  );
}
