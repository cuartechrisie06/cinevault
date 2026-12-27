import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WatchlistProvider } from "@/context/WatchlistContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CineVault — Dark Cinema Movie Discovery",
    template: "%s | CineVault",
  },
  description:
    "Discover trending, top-rated, and upcoming cinema with live search, genre filtering, trailers, and a personal watchlist.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark`}>
      <body className="flex min-h-screen flex-col font-sans text-zinc-100 antialiased selection:bg-amber-400/30 selection:text-amber-200">
        <WatchlistProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </WatchlistProvider>
      </body>
    </html>
  );
}
