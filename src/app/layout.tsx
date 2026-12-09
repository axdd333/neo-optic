import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion/MotionProvider";

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--next-font-plex-mono",
  display: "swap",
  weight: ["400", "600", "700"],
  // If the webfont can't load, fall back to a real monospace, not an Arial-shaped stand-in.
  fallback: ["ui-monospace", "SF Mono", "Menlo", "Consolas", "monospace"],
  adjustFontFallback: false,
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
      className={plexMono.variable}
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
