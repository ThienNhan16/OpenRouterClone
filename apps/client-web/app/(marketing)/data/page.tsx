import type { Metadata } from "next";

import { Card, SectionHeading } from "@openroute/ui";

export const metadata: Metadata = {
  title: "Data \u2013 OpenRoute",
  description: "OpenRoute data policies and transparency.",
};

export default function DataPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Transparency"
        title="Data & Privacy"
        description="How OpenRoute handles your data across providers."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold">Privacy Mode</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            When enabled, prompts and completions are never logged by OpenRoute.
            Requests are forwarded directly to providers with zero intermediate storage.
            Configure per-request or globally in your dashboard.
          </p>
        </Card>
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold">Provider Data Policies</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            Each LLM provider has different data retention and training policies.
            OpenRoute surfaces this information so you can make informed decisions
            about which providers to use for sensitive workloads.
          </p>
        </Card>
      </div>
      <Card className="space-y-4">
        <h3 className="text-lg font-semibold">Compliance</h3>
        <p className="text-sm text-[color:var(--muted-foreground)]">
          OpenRoute is SOC 2 Type II compliant. Enterprise customers can access
          additional compliance documentation, including GDPR Data Processing Agreements,
          HIPAA Business Associate Agreements, and custom security questionnaire responses.
        </p>
      </Card>
    </div>
  );
}
