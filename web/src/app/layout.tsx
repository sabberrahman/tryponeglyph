import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { Doto, Geist_Mono, Hind_Siliguri, Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import "./footer.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});
const doto = Doto({ subsets: ["latin"], weight: ["700", "900"], variable: "--font-doto", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const title = "poneglyph — every factory in bangladesh, in plain sight.";
const description =
  "the on-time delivery record for bangladesh's garment factories. the factory hears first, the buyer gets a plan, not a surprise, and every promise goes on the record.";

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title,
  description,
  openGraph: { title, description, siteName: "poneglyph", type: "website", locale: "en_US", alternateLocale: ["bn_BD"] },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: "/favicon-factory-64.png", apple: "/favicon-factory-180.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const fonts = [inter, geistMono, hind, doto, instrument].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={fonts}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
