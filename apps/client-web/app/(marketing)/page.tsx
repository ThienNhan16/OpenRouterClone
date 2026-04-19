import type { Metadata } from "next";

import { MarketingScreen } from "@/components/marketing/marketing-screen";

export const metadata: Metadata = {
  title: "OpenRoute \u2013 Unified AI Model Gateway",
  description:
    "Access 300+ AI models through a single API. Compare pricing, switch providers, and scale with OpenRoute.",
};

export default function HomePage() {
  return <MarketingScreen page="home" />;
}
