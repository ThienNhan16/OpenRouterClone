import type { Metadata } from "next";

import { MarketingScreen } from "@/components/marketing/marketing-screen";

export const metadata: Metadata = {
  title: "AI Model Rankings \u2013 OpenRoute",
  description:
    "Real-time AI model rankings based on usage data from millions of requests.",
};

export default function RankingsPage() {
  return <MarketingScreen page="rankings" />;
}
