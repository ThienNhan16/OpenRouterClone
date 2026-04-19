import type { Metadata } from "next";

import { Card, SectionHeading } from "@openroute/ui";

export const metadata: Metadata = {
  title: "Privacy Policy \u2013 OpenRoute",
  description: "How OpenRoute handles and protects your data.",
};

export default function PrivacyPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Legal"
        title="Privacy Policy"
        description="Last updated: January 2025"
      />
      <div className="space-y-6">
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold">Data Collection</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            We collect only the minimum data necessary to operate the service. This includes account
            information (email, name), API usage metrics, and payment information. We do not sell
            your data to third parties.
          </p>
        </Card>
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold">Prompt Data</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            By default, prompts and completions are not logged or stored. When privacy mode is enabled,
            requests are sent directly to providers without any intermediate storage. You can configure
            logging preferences in your dashboard settings.
          </p>
        </Card>
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold">Data Retention</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            Usage logs are retained for 30 days by default. You can request deletion of your data
            at any time through your account settings or by contacting support.
          </p>
        </Card>
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold">Third-Party Providers</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            When you make API requests through OpenRoute, your prompts are forwarded to the selected
            LLM provider. Each provider has their own privacy policy and data handling practices.
            We recommend reviewing the privacy policies of the providers you use.
          </p>
        </Card>
      </div>
    </div>
  );
}
