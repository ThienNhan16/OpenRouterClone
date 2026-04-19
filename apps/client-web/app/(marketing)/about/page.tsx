import type { Metadata } from "next";

import { Card, SectionHeading } from "@openroute/ui";

export const metadata: Metadata = {
  title: "About \u2013 OpenRoute",
  description:
    "Learn about OpenRoute's mission to make AI accessible through a unified gateway.",
};

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Company"
        title="About OpenRoute"
        description="We're building the unified interface for large language models."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <h3 className="text-xl font-semibold">Our Mission</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            OpenRoute provides a single API to access all major LLM providers.
            We believe developers shouldn&apos;t be locked into one provider. Our routing infrastructure
            handles failover, cost optimization, and privacy controls so you can focus on building.
          </p>
        </Card>
        <Card className="space-y-4">
          <h3 className="text-xl font-semibold">Why OpenRoute?</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            Better prices through provider competition, better uptime through automatic failover,
            and no subscriptions. Pay only for the tokens you use, with full transparency on
            pricing across every model.
          </p>
        </Card>
      </div>
      <Card className="space-y-4">
        <h3 className="text-xl font-semibold">Built for developers</h3>
        <p className="text-sm text-[color:var(--muted-foreground)]">
          Our team is made up of engineers who experienced the pain of managing multiple LLM providers
          firsthand. We built OpenRoute to solve our own problems, and now we&apos;re sharing it with
          the world. We&apos;re backed by leading investors and trusted by thousands of developers and companies.
        </p>
      </Card>
    </div>
  );
}
