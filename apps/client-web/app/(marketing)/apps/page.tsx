import type { Metadata } from "next";

import { MarketingScreen } from "@/components/marketing/marketing-screen";

export const metadata: Metadata = {
  title: "App & Agent Rankings \u2013 OpenRoute",
  description:
    "Discover the most popular apps and agents built on OpenRoute.",
};

export default function AppsPage() {
  return <MarketingScreen page="apps" />;
}
