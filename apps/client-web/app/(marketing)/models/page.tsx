import type { Metadata } from "next";

import { ModelsCatalogScreen } from "@/components/models/models-catalog-screen";

export const metadata: Metadata = {
  title: "AI Models Directory \u2013 OpenRoute",
  description:
    "Browse 300+ AI models. Compare capabilities, pricing, and performance.",
};

export default function ModelsPage() {
  return <ModelsCatalogScreen />;
}
