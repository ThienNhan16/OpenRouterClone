import type { Metadata } from "next";

import { DocsScreen } from "@/components/docs/docs-screen";

type DocsCatchAllPageProps = {
  params: {
    slug: string[];
  };
};

export function generateMetadata({ params }: DocsCatchAllPageProps): Metadata {
  const title = params.slug[params.slug.length - 1].replace(/-/g, " ");
  return {
    title: `${title} \u2013 OpenRoute Docs`,
    description: `Documentation for ${title} on OpenRoute.`,
  };
}

export default function DocsCatchAllPage({ params }: DocsCatchAllPageProps) {
  return <DocsScreen slug={params.slug} />;
}
