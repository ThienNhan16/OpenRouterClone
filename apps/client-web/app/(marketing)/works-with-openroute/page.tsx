import type { Metadata } from "next";

import { Card, SectionHeading } from "@openroute/ui";

const INTEGRATIONS = [
  { name: "LangChain", category: "Framework", description: "Use OpenRoute as a drop-in replacement for any LLM provider in LangChain." },
  { name: "LlamaIndex", category: "Framework", description: "Connect LlamaIndex pipelines to 300+ models through a single API key." },
  { name: "Vercel AI SDK", category: "Framework", description: "Stream responses from any model using the Vercel AI SDK with OpenRoute." },
  { name: "AutoGen", category: "Agents", description: "Power multi-agent conversations with automatic model routing and failover." },
  { name: "CrewAI", category: "Agents", description: "Build AI agent crews with cost-optimized model selection per agent role." },
  { name: "Cursor", category: "IDE", description: "Use OpenRoute as your AI backend in Cursor for code generation and editing." },
  { name: "Continue", category: "IDE", description: "Configure Continue to use any model through OpenRoute's unified API." },
  { name: "Cline", category: "IDE", description: "Connect Cline to OpenRoute for autonomous coding with model flexibility." }
];

export const metadata: Metadata = {
  title: "Works With OpenRoute",
  description:
    "Tools, platforms, and integrations that work with OpenRoute.",
};

export default function WorksWithOpenRoutePage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Ecosystem"
        title="Works with OpenRoute"
        description="OpenRoute is compatible with the OpenAI API format, making it a drop-in replacement for hundreds of tools and frameworks."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        {INTEGRATIONS.map((item) => (
          <Card key={item.name} className="flex items-start gap-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[color:var(--panel-muted)] text-sm font-bold text-[color:var(--accent-400)]">
              {item.name.charAt(0)}
            </span>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{item.name}</h3>
                <span className="rounded bg-[color:var(--badge-neutral-bg)] px-1.5 py-0.5 text-xs text-[color:var(--badge-neutral-fg)]">{item.category}</span>
              </div>
              <p className="text-sm text-[color:var(--muted-foreground)]">{item.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
