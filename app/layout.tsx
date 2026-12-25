
import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/layout/ScrollToTop";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://movewell-physio-kappa.vercel.app"),

  title: {
    default: "MoveWell Physiotherapy | Sports Injury Specialists",
    template: "%s | MoveWell Physiotherapy",
  },

  description:
    "Sports physiotherapy and injury assessments in Islington, London. Get personalised guidance to move better and recover stronger.",

  applicationName: "MoveWell Physiotherapy",

  openGraph: {
    title: "MoveWell Physiotherapy | Sports Injury Specialists",
    description:
      "Sports physiotherapy and injury assessments in Islington, London. Move better, recover stronger.",
    url: "https://movewell-physio-kappa.vercel.app/",
    siteName: "MoveWell Physiotherapy",
    locale: "en_GB",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "MoveWell Physiotherapy | Sports Injury Specialists",
    description:
      "Sports physiotherapy and injury assessments in Islington, London.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${inter.variable}`}>
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
