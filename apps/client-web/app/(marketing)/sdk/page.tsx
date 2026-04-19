import type { Metadata } from "next";

import { Card, CodeBlock, SectionHeading } from "@openroute/ui";

export const metadata: Metadata = {
  title: "SDK Reference \u2013 OpenRoute",
  description: "Official SDKs for Python, TypeScript, and more.",
};

export default function SdkPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Developer"
        title="SDK & Libraries"
        description="Official client libraries for integrating with OpenRoute."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="space-y-3">
          <h3 className="text-lg font-semibold">Python</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">The official Python SDK with full type hints and async support.</p>
          <CodeBlock label="Install" language="bash" value="pip install openroute" />
        </Card>
        <Card className="space-y-3">
          <h3 className="text-lg font-semibold">TypeScript / Node.js</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">Full TypeScript support with streaming, retries, and error handling.</p>
          <CodeBlock label="Install" language="bash" value="npm install openroute" />
        </Card>
        <Card className="space-y-3">
          <h3 className="text-lg font-semibold">REST API</h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">OpenAI-compatible REST API. Use any HTTP client or existing OpenAI SDK.</p>
          <CodeBlock label="Base URL" language="bash" value="https://api.openroute.ai/v1" />
        </Card>
      </div>
      <Card className="space-y-4">
        <h3 className="text-lg font-semibold">OpenAI Compatibility</h3>
        <p className="text-sm text-[color:var(--muted-foreground)]">
          OpenRoute is fully compatible with the OpenAI API format. Simply change the base URL
          and API key in your existing OpenAI SDK setup to start using 300+ models from all providers.
        </p>
      </Card>
    </div>
  );
}
