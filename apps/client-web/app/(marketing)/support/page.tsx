import type { Metadata } from "next";
import Link from "next/link";

import { Button, Card, SectionHeading } from "@openroute/ui";

import { FaqSearch } from "@/components/support/faq-search";

const FAQ_CATEGORIES = [
  {
    title: "Getting started",
    items: [
      { q: "How do I get an API key?", a: "Sign up for a free account, then navigate to Dashboard → API Keys to create your first key." },
      { q: "What models are available?", a: "OpenRoute provides access to 300+ models from 50+ providers including OpenAI, Anthropic, Google, Meta, and more." },
      { q: "Is there a free tier?", a: "Yes. Free-tier users can access select models with daily and per-minute rate limits, ideal for testing and prototyping." }
    ]
  },
  {
    title: "Pricing and Fees",
    items: [
      { q: "How does pricing work?", a: "You pay per token at the rate set by each model provider. There are no subscriptions or platform fees on top." },
      { q: "What payment methods are accepted?", a: "We accept credit cards and crypto for credit top-ups. Enterprise customers can use invoicing and POs." },
      { q: "Can I set spending limits?", a: "Yes. Each API key supports monthly and daily budget caps. Guardrails can enforce additional spending limits." }
    ]
  },
  {
    title: "Models and Providers",
    items: [
      { q: "How does model routing work?", a: "OpenRoute routes requests to the best available provider for your selected model based on latency, cost, and availability." },
      { q: "Can I choose a specific provider?", a: "Yes. Presets and routing policies allow you to pin providers, set ordering preferences, and exclude specific regions." },
      { q: "What happens if a provider is down?", a: "When fallback is enabled, requests automatically route to the next available provider for the same model." }
    ]
  },
  {
    title: "API Technical Specifications",
    items: [
      { q: "Is the API compatible with OpenAI?", a: "Yes. OpenRoute provides an OpenAI-compatible API so you can switch with a single base URL change." },
      { q: "Do you support streaming?", a: "Yes. Server-sent events (SSE) streaming is supported for all text generation models." },
      { q: "What are the rate limits?", a: "Free-tier users have per-minute and daily limits. Pay-as-you-go users have no platform-level rate limits." }
    ]
  },
  {
    title: "Privacy and Data Logging",
    items: [
      { q: "Do you log my prompts?", a: "By default, prompts are not stored. You can opt into Input & Output Logging in Observability settings." },
      { q: "What is Zero Data Retention (ZDR)?", a: "ZDR providers contractually guarantee they do not retain your data after processing. Filter for ZDR in routing policies." },
      { q: "Can I use a privacy-only mode?", a: "Yes. Enable Privacy Mode in your routing policy to restrict traffic to providers that meet strict data handling requirements." }
    ]
  },
  {
    title: "Credit and Billing Systems",
    items: [
      { q: "How do credits work?", a: "Credits are prepaid balances used to pay for API usage. Add credits via top-up and they are deducted per-request." },
      { q: "Can I get a refund?", a: "Unused credits may be refundable depending on circumstances. Contact support for assistance." },
      { q: "How do I export billing records?", a: "Navigate to Dashboard → Billing to view transaction history. Enterprise users can export CSV/PDF invoices." }
    ]
  },
  {
    title: "Account Management",
    items: [
      { q: "How do I create an organization?", a: "Organizations allow teams to share API keys, budgets, and policies. Create one from the dashboard settings." },
      { q: "Can I rotate API keys?", a: "Yes. Create a new key, migrate your workloads, then revoke the old key. A rotation guide is available in the docs." },
      { q: "How do management keys differ from API keys?", a: "Management keys are for admin operations only (key management, org settings) and cannot be used for completions." }
    ]
  }
];

export const metadata: Metadata = {
  title: "Support \u2013 OpenRoute",
  description:
    "Get help with OpenRoute. FAQs, guides, and contact options.",
};

export default function SupportPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Help Center"
        title="Support"
        description="Get help with OpenRoute. We're here to help you build."
      />

      {/* Header actions */}
      <div className="flex flex-wrap gap-4">
        <Link href="/docs">
          <Button>View Documentation</Button>
        </Link>
        <Link href="mailto:support@openroute.ai">
          <Button variant="secondary">Create Ticket</Button>
        </Link>
      </div>

      {/* FAQ categories with search */}
      <FaqSearch categories={FAQ_CATEGORIES} />

      {/* Still need help */}
      <section className="space-y-4 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-6 text-center">
        <h3 className="text-xl font-semibold">Still need help?</h3>
        <p className="text-sm text-[color:var(--muted-foreground)]">
          Our team is here to assist. Reach out through email or join our community.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="mailto:support@openroute.ai">
            <Button>Email Support</Button>
          </Link>
          <a href="https://discord.gg/openroute" rel="noopener noreferrer" target="_blank">
            <Button variant="secondary">Join Discord</Button>
          </a>
        </div>
      </section>

      {/* System status */}
      <Card>
        <h3 className="text-lg font-semibold">System Status</h3>
        <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
          Check the current status of all OpenRoute services and providers on our status page.
          Subscribe to notifications for outage alerts and maintenance windows.
        </p>
        <a className="mt-3 inline-block text-sm text-[color:var(--accent-400)] hover:underline" href="https://status.openroute.ai" rel="noopener noreferrer" target="_blank">
          View status page →
        </a>
      </Card>
    </div>
  );
}
