import type { Metadata } from "next";

import { ModelDetailScreen } from "@/components/models/model-detail-screen";

type ModelDetailPageProps = {
  params: {
    slug: string[];
  };
  searchParams: {
    section?: string;
  };
};

export function generateMetadata({ params, searchParams }: ModelDetailPageProps): Metadata {
  const resolvedSlug = params.slug.join("/");
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://openroute.local";
  const canonical = searchParams.section
    ? `${siteUrl}/models/${resolvedSlug}?section=${searchParams.section}`
    : `${siteUrl}/models/${resolvedSlug}`;
  return {
    title: `${resolvedSlug.replace(/-/g, " ")} – OpenRoute`,
    description: `Details, pricing, and API access for ${resolvedSlug.replace(/-/g, " ")} on OpenRoute.`,
    alternates: { canonical },
  };
}

export default function ModelDetailPage({ params, searchParams }: ModelDetailPageProps) {
  return <ModelDetailScreen section={searchParams.section} slug={params.slug.join("/")} />;
}
