import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from '../components/Navbar'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Al Maghribi Perfumes | Luxury Fragrances & Oriental Oud",
    template: "%s | Al Maghribi Perfumes",
  },
  description:
    "Discover exquisite luxury perfumes, rare oriental ouds, and authentic attars crafted by Al Maghribi. Experience the essence of timeless elegance.",
  keywords: [
    "Al Maghribi",
    "Perfumes",
    "Oud",
    "Attar",
    "Luxury Fragrances",
    "Arabian Perfumes",
    "Oriental Scents",
    "Musk",
  ],
  authors: [{ name: "Al Maghribi" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Al Maghribi Perfumes | Luxury Fragrances & Oriental Oud",
    description:
      "Discover exquisite luxury perfumes, rare oriental ouds, and authentic attars crafted by Al Maghribi.",
    url: "https://almaghribi.com", // Replace with your actual domain
    siteName: "Al Maghribi Perfumes",
    images: [
      {
        url: "/og-image.jpg", // Image shown when sharing your site link on social media
        width: 1200,
        height: 630,
        alt: "Al Maghribi Luxury Perfumes",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Al Maghribi Perfumes",
    description:
      "Discover exquisite luxury perfumes, rare oriental ouds, and authentic attars.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >

      <body className="min-h-full flex flex-col">
        <nav>
          <Navbar />
        </nav>
         {children}
      </body>
    </html>
  );
}
