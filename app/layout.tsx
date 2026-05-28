import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Inter } from "next/font/google";
import { business } from "@/lib/business-data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: "Dentist Auburn NSW | Auburn Dental Care Clinic",
    template: "%s | Auburn Dental Care",
  },
  description:
    "Auburn Dental Care offers children's dentistry, emergency dental care, root canal treatment, crowns, implants, cosmetic dentistry, bridges, and teeth whitening in Auburn NSW.",
  openGraph: {
    title: "Dentist Auburn NSW | Auburn Dental Care Clinic",
    description:
      "Honest, thorough dental care in Auburn NSW with emergency services, children's dentistry, implants, crowns, and cosmetic treatments.",
    url: business.siteUrl,
    siteName: business.name,
    locale: "en_AU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
