import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";

import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://openroute.local";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "OpenRoute Client",
    template: "%s | OpenRoute"
  },
  description: "Unified AI gateway workspace for developers, product teams, and platform operators.",
  openGraph: {
    title: "OpenRoute Client",
    description: "Unified AI gateway workspace for developers, product teams, and platform operators.",
    url: siteUrl,
    siteName: "OpenRoute",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenRoute Client",
    description: "Unified AI gateway workspace for developers, product teams, and platform operators."
  }
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html className={inter.variable} lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
