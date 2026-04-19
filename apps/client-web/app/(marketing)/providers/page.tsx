import type { Metadata } from "next";

import { MarketingScreen } from "@/components/marketing/marketing-screen";

export const metadata: Metadata = {
  title: "AI Providers \u2013 OpenRoute",
  description:
    "OpenRoute partners with leading AI providers for reliable model access.",
};

export default function ProvidersPage() {
  return <MarketingScreen page="providers" />;
}
