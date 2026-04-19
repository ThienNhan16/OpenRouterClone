import type { Metadata } from "next";

import { Card, SectionHeading } from "@openroute/ui";

export const metadata: Metadata = {
  title: "Labs \u2013 OpenRoute",
  description: "Experimental features and research from OpenRoute.",
};

export default function LabsPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Experimental"
        title="OpenRoute Labs"
        description="Explore experimental features and cutting-edge model capabilities before they go mainstream."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-3">
          <h3 className="text-lg font-semibold">Reasoning Models</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            Test the latest reasoning and chain-of-thought models from multiple providers,
            including extended thinking modes and structured output generation.
          </p>
        </Card>
        <Card className="space-y-3">
          <h3 className="text-lg font-semibold">Multi-Modal Routing</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            Experiment with routing strategies that combine text, image, and audio models
            in a single pipeline for complex multi-modal tasks.
          </p>
        </Card>
        <Card className="space-y-3">
          <h3 className="text-lg font-semibold">Model Arena</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            Compare model outputs side-by-side with our blind evaluation tool.
            Vote on responses to contribute to community rankings.
          </p>
        </Card>
        <Card className="space-y-3">
          <h3 className="text-lg font-semibold">Prompt Playground</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            Advanced prompt engineering workspace with templates, variables,
            and automated testing against multiple models simultaneously.
          </p>
        </Card>
      </div>
    </div>
  );
}
