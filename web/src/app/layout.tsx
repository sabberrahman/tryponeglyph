import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";

// a classical serif for the name carved in stone
const carve = Cormorant_Garamond({ subsets: ["latin"], weight: "700", variable: "--font-carve", display: "swap" });

export const metadata: Metadata = {
  title: "Poneglyph",
  description: "History, set in stone.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eceef3" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1118" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={carve.variable}>
      <body>{children}</body>
    </html>
  );
}
