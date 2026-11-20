import type { Metadata, Viewport } from "next";
import { Exo_2 } from "next/font/google";
import localFont from "next/font/local";
import { sait } from "@/content/sait";
import { CVETOVE } from "@/lib/cvetove";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Exo 2 е шрифтът на текстовете в hack-tues.com и има кирилица. Екипът го избра и за заглавията тук.
const exo2 = Exo_2({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-exo2",
});

// LLPixel няма кирилица: само за латинското „Hack TUES 13“ и цифри.
const llpixel = localFont({
  src: "./LLPixel.woff2",
  display: "swap",
  variable: "--font-llpixel",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: sait.ime,
  description: sait.seoOpisanie,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "bg_BG",
    siteName: sait.ime,
    title: sait.ime,
    description: sait.seoOpisanie,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: sait.ime, description: sait.seoOpisanie },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: CVETOVE.bg,
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bg" className={`${exo2.variable} ${llpixel.variable}`}>
      <body className="min-h-svh antialiased">{children}</body>
    </html>
  );
}
