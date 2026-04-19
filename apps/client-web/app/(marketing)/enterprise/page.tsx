import type { Metadata } from "next";

import { MarketingScreen } from "@/components/marketing/marketing-screen";

export const metadata: Metadata = {
  title: "Enterprise \u2013 OpenRoute",
  description:
    "Enterprise-grade AI infrastructure with dedicated support, SLAs, and compliance.",
};

export default function EnterprisePage() {
  return <MarketingScreen page="enterprise" />;
}
