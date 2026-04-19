import type { Metadata } from "next";

import { Card, SectionHeading } from "@openroute/ui";

export const metadata: Metadata = {
  title: "Terms of Service \u2013 OpenRoute",
  description: "OpenRoute terms of service and usage policies.",
};

export default function TermsPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Legal"
        title="Terms of Service"
        description="Last updated: January 2025"
      />
      <div className="space-y-6">
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold">Acceptance of Terms</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            By accessing or using the OpenRoute API and services, you agree to be bound by these
            Terms of Service. If you do not agree to these terms, do not use the service.
          </p>
        </Card>
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold">Use of Service</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            You may use the OpenRoute API for lawful purposes only. You are responsible for all
            content generated through your API keys. Abuse, including but not limited to generating
            harmful content, circumventing rate limits, or reselling access, may result in account
            termination.
          </p>
        </Card>
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold">Billing & Credits</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            OpenRoute operates on a pay-as-you-go model. You are billed for tokens consumed through
            the API. Prepaid credits are non-refundable. We reserve the right to adjust pricing
            with 30 days notice.
          </p>
        </Card>
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold">Limitation of Liability</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            OpenRoute provides the service &ldquo;as is&rdquo; without warranty. We are not liable for any
            downstream effects of model outputs, provider outages, or data loss. Our total liability
            is limited to the amount you paid in the preceding 12 months.
          </p>
        </Card>
      </div>
    </div>
  );
}
