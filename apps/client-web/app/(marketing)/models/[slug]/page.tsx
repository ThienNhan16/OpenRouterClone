import type { Metadata } from "next";

import { ModelDetailScreen } from "@/components/models/model-detail-screen";

type ModelDetailPageProps = {
  params: {
    slug: string;
  };
  searchParams: {
    section?: string;
  };
};

export function generateMetadata({ params, searchParams }: ModelDetailPageProps): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://openroute.local";
  const canonical = searchParams.section
    ? `${siteUrl}/models/${params.slug}?section=${searchParams.section}`
    : `${siteUrl}/models/${params.slug}`;
  return {
    title: `${params.slug.replace(/-/g, " ")} \u2013 OpenRoute`,
    description: `Details, pricing, and API access for ${params.slug.replace(/-/g, " ")} on OpenRoute.`,
    alternates: { canonical },
  };
}

export default function ModelDetailPage({ params, searchParams }: ModelDetailPageProps) {
  return <ModelDetailScreen section={searchParams.section} slug={params.slug} />;
}
