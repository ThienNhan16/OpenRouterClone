import type { Metadata } from "next";

import { CompareScreen } from "@/components/marketing/compare-screen";

export const metadata: Metadata = {
  title: "Compare Models \u2013 OpenRoute",
  description:
    "Side-by-side comparison of AI models on pricing, speed, and capabilities.",
};

export default function ComparePage() {
  return <CompareScreen />;
}
