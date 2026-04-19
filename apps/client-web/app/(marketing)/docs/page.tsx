import type { Metadata } from "next";

import { DocsScreen } from "@/components/docs/docs-screen";

export const metadata: Metadata = {
  title: "Documentation \u2013 OpenRoute",
  description:
    "Get started with OpenRoute API. Guides, references, and SDK documentation.",
};

export default function DocsPage() {
  return <DocsScreen slug={["getting-started", "quickstart"]} />;
}
