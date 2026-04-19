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

const adminUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://admin.openroute.local";

export const metadata: Metadata = {
  metadataBase: new URL(adminUrl),
  title: {
    default: "OpenRoute Admin Console",
    template: "%s | OpenRoute Admin"
  },
  description: "Internal admin portal for providers, models, pricing, requests, content, and feature flags.",
  robots: {
    index: false,
    follow: false
  }
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html className={inter.variable} lang="en">
      <body className="font-sans antialiased">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
