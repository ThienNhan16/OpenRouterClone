import type { Metadata } from "next";

import { MarketingScreen } from "@/components/marketing/marketing-screen";

export const metadata: Metadata = {
  title: "Pricing \u2013 OpenRoute",
  description:
    "Simple, transparent pricing for AI model access. Pay only for what you use.",
};

export default function PricingPage() {
  return <MarketingScreen page="pricing" />;
}
