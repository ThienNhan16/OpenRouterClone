import type { Metadata } from "next";

import { Card, SectionHeading } from "@openroute/ui";

export const metadata: Metadata = {
  title: "State of AI \u2013 OpenRoute",
  description: "Insights and trends from OpenRoute's AI model usage data.",
};

export default function StateOfAiPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Research"
        title="State of AI"
        description="Insights and trends from billions of API requests across the AI ecosystem."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="space-y-2">
          <p className="text-3xl font-bold text-[color:var(--accent-400)]">2.1B+</p>
          <p className="text-sm text-[color:var(--muted-foreground)]">Tokens processed daily</p>
        </Card>
        <Card className="space-y-2">
          <p className="text-3xl font-bold text-[color:var(--accent-400)]">300+</p>
          <p className="text-sm text-[color:var(--muted-foreground)]">Models available</p>
        </Card>
        <Card className="space-y-2">
          <p className="text-3xl font-bold text-[color:var(--accent-400)]">50+</p>
          <p className="text-sm text-[color:var(--muted-foreground)]">AI providers connected</p>
        </Card>
      </div>
      <Card className="space-y-4">
        <h3 className="text-xl font-semibold">Trends</h3>
        <p className="text-sm text-[color:var(--muted-foreground)]">
          Reasoning models have seen a 340% increase in usage over the past quarter.
          Multi-modal requests (image + text) now account for 18% of all API calls.
          Average context lengths have doubled since Q3 2024, driven by the availability
          of 1M+ token context windows.
        </p>
      </Card>
      <Card className="space-y-4">
        <h3 className="text-xl font-semibold">Model Popularity Shifts</h3>
        <p className="text-sm text-[color:var(--muted-foreground)]">
          Claude Sonnet variants continue to dominate coding tasks, while GPT-4o leads
          in general-purpose chat. Open-source models (Llama, DeepSeek) have grown to
          capture 28% of total token volume, up from 12% a year ago.
        </p>
      </Card>
    </div>
  );
}
