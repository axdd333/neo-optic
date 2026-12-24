import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { MotionProvider } from "@/components/motion/MotionProvider";

// Closest match to the headline lettering in the approved Aqua mockup.
const headline = Noto_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-headline",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tryoptic.cc";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Optic: read your footprint before others do",
    template: "%s | Optic",
  },
  description:
    "See what a recruiter, investor or visa screener may conclude from your public footprint, privately. Join the Optic waitlist.",
  keywords: [
    "digital footprint check",
    "recruiter social media screening",
    "visa social media check",
    "founder online presence audit",
    "Optic",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Optic",
    title: "Optic: read your footprint before others do",
    description:
      "See what a recruiter, investor or visa screener may conclude from your public footprint, privately. Join the Optic waitlist.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Optic: read your footprint before others do",
    description:
      "A private footprint self-audit for job seekers, founders and visa applicants. Join the waitlist.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={headline.variable}
      data-worker-busy="false"
      suppressHydrationWarning
    >
      <body>
        <a href="#main-content" className="skip-link sr-only-focusable">
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
