import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agentic Launch | Modern Company Formation & Compliance Platform",
  description:
    "Agentic Launch blends the best of LegalZoom, ZenBusiness, Doola, Clerky, Easy Filing, Bizee, and Firstbase into a single founder-first operating stack.",
  openGraph: {
    title: "Agentic Launch | Modern Company Formation & Compliance Platform",
    description:
      "Form, launch, and scale in days with automated filings, EIN issuance, and compliance workflows inspired by top formation leaders.",
    url: "https://agentic-2ea5b0ba.vercel.app",
    siteName: "Agentic Launch",
    images: [
      {
        url: "https://agentic-2ea5b0ba.vercel.app/og-preview.svg",
        width: 1200,
        height: 630,
        alt: "Agentic Launch platform preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic Launch | Modern Company Formation & Compliance Platform",
    description:
      "A founder-first operating stack inspired by LegalZoom, ZenBusiness, Doola, Clerky, Easy Filing, Bizee, and Firstbase.",
    images: ["https://agentic-2ea5b0ba.vercel.app/og-preview.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
