"use client";

import Link from "next/link";

import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Badge, Button, Card, EmptyState, SectionHeading } from "@openroute/ui";

import {
  useAnnouncementsQuery,
  useAppsPageQuery,
  useEnterprisePageQuery,
  usePricingPageQuery,
  useRankingsPageQuery
} from "@/hooks/use-public-queries";

import { QueryState } from "@/components/query-state";
import { ContactSalesForm } from "@/components/marketing/contact-sales-form";

const PROVIDER_LIST = [
  { name: "Google Vertex", region: "US", models: 41, free: 0, daily: "437.6B", monthly: "12.2T", badges: ["No training", "ZDR", "BYOK"] },
  { name: "Amazon Bedrock", region: "US", models: 21, free: 0, daily: "390.0B", monthly: "8.1T", badges: ["Moderation required", "No training", "ZDR", "BYOK"] },
  { name: "OpenAI", region: "US", models: 60, free: 0, daily: "290.5B", monthly: "6.9T", badges: ["Moderation required", "No training", "BYOK"] },
  { name: "MiniMax", region: "SG", models: 7, free: 0, daily: "262.5B", monthly: "7.4T", badges: ["No training", "BYOK"] },
  { name: "Google AI Studio", region: "US", models: 22, free: 7, daily: "179.0B", monthly: "3.8T", badges: ["No training", "BYOK"] },
  { name: "Anthropic", region: "US", models: 11, free: 0, daily: "140.9B", monthly: "2.7T", badges: ["Moderation required", "No training", "BYOK"] },
  { name: "DeepInfra", region: "US", models: 75, free: 0, daily: "109.6B", monthly: "2.8T", badges: ["No training", "ZDR", "BYOK"] },
  { name: "xAI", region: "US", models: 10, free: 0, daily: "103.5B", monthly: "3.4T", badges: ["No training", "BYOK"] },
  { name: "Alibaba Cloud", region: "SG", models: 39, free: 0, daily: "90.0B", monthly: "9.3T", badges: ["No training", "BYOK"] },
  { name: "Mistral", region: "FR", models: 25, free: 0, daily: "13.4B", monthly: "359.1B", badges: ["No training", "BYOK"] },
  { name: "DeepSeek", region: "CN", models: 1, free: 0, daily: "24.3B", monthly: "866.4B", badges: ["BYOK"] },
  { name: "Groq", region: "US", models: 8, free: 0, daily: "23.3B", monthly: "643.4B", badges: ["No training", "ZDR", "BYOK"] },
  { name: "Together", region: "US", models: 27, free: 0, daily: "29.1B", monthly: "464.6B", badges: ["No training", "ZDR", "BYOK"] },
  { name: "Fireworks", region: "US", models: 7, free: 0, daily: "13.2B", monthly: "309.2B", badges: ["No training", "ZDR", "BYOK"] },
  { name: "Perplexity", region: "US", models: 7, free: 0, daily: "917.8M", monthly: "38.0B", badges: ["No training", "ZDR", "BYOK"] },
  { name: "Cohere", region: "US", models: 7, free: 0, daily: "25.1M", monthly: "1.6B", badges: ["Moderation required", "No training", "BYOK"] }
];

export function PricingScreen() {
  const query = usePricingPageQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <div className="space-y-10">
          <SectionHeading
            eyebrow="Pricing"
            title="Simple, transparent pricing"
            description="Pay only for what you use. No subscriptions, no commitments."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {query.data.plans.map((plan) => (
              <Card key={plan.id} className={plan.featured ? "border-[color:var(--accent-500)]" : ""}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted-foreground)]">{plan.name}</p>
                    <h3 className="mt-2 text-4xl font-semibold">{plan.priceLabel}</h3>
                  </div>
                  {plan.featured ? <Badge tone="success">Popular</Badge> : null}
                </div>
                <p className="mt-4 text-sm text-[color:var(--muted-foreground)]">{plan.subtitle}</p>
                <div className="mt-5 grid gap-3">
                  {plan.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="size-4 shrink-0 text-[color:var(--accent-600)]" />
                      {highlight}
                    </div>
                  ))}
                </div>
                <Button className="mt-6 w-full">{plan.ctaLabel}</Button>
              </Card>
            ))}
          </div>

          {/* Comparison matrix */}
          <Card>
            <h3 className="text-xl font-semibold mb-4">Compare plans</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[color:var(--border-soft)]">
                    <th className="py-3 pr-4 text-left font-semibold text-[color:var(--muted-foreground)]">Feature</th>
                    {query.data.plans.map((plan) => (
                      <th key={plan.id} className="py-3 px-4 text-center font-semibold">{plan.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {query.data.matrix.map((row) => (
                    <tr key={row.feature} className="border-b border-[color:var(--border-soft)]">
                      <td className="py-3 pr-4 font-medium">{row.feature}</td>
                      {row.values.map((value, i) => (
                        <td key={i} className="py-3 px-4 text-center text-[color:var(--muted-foreground)]">
                          {value === "✓" ? (
                            <CheckCircle2 className="mx-auto size-4 text-[color:var(--badge-success-fg)]" />
                          ) : value === "—" ? (
                            <span className="text-[color:var(--muted-foreground)] opacity-40">—</span>
                          ) : (
                            value
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* FAQ */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Frequently Asked Questions</h3>
            {(() => {
              const categories = [...new Set(query.data.faqs.map((f) => f.category ?? "General"))];
              return categories.map((cat) => (
                <div key={cat} className="space-y-3">
                  <h4 className="text-lg font-semibold text-[color:var(--accent-500)]">{cat}</h4>
                  {query.data!.faqs.filter((f) => (f.category ?? "General") === cat).map((faq) => (
                    <Card key={faq.question}>
                      <p className="font-semibold">{faq.question}</p>
                      <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">{faq.answer}</p>
                    </Card>
                  ))}
                </div>
              ));
            })()}
          </div>
        </div>
      ) : null}
    </QueryState>
  );
}

export function EnterpriseScreen() {
  const query = useEnterprisePageQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <div className="space-y-10">
          <SectionHeading
            eyebrow="Enterprise"
            title="For teams that need resilience, control, and clear ownership lines."
            description="The enterprise story here is less about vanity metrics and more about governance, auditability, and safe provider orchestration."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {query.data.pillars.map((pillar) => (
              <Card key={pillar.title} title={pillar.title} description={pillar.summary}>
                <div className="grid gap-3">
                  {pillar.bullets.map((bullet) => (
                    <div key={bullet} className="flex items-center gap-3 text-sm text-[color:var(--muted-foreground)]">
                      <CheckCircle2 className="size-4 text-[color:var(--accent-600)]" />
                      {bullet}
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="grid gap-5">
              {query.data.benefits.map((benefit) => (
                <Card key={benefit.title} title={benefit.title} description={benefit.summary} />
              ))}
            </div>
            <ContactSalesForm />
          </div>

          {/* CTA stack */}
          <div className="flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-8">
            <Link href="/enterprise#contact">
              <Button>Contact Sales</Button>
            </Link>
            <a href="mailto:sales@openroute.ai">
              <Button variant="secondary">Get In Touch</Button>
            </a>
            <Link href="/dashboard/api-keys">
              <Button variant="secondary">Create API Key</Button>
            </Link>
          </div>
        </div>
      ) : null}
    </QueryState>
  );
}

export function RankingsScreen() {
  const query = useRankingsPageQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <div className="space-y-12">
          {/* Hero */}
          <div>
            <h1 className="text-4xl font-bold">AI Model Rankings</h1>
            <p className="mt-2 text-[color:var(--muted-foreground)]">
              Based on real usage data from millions of users accessing models through OpenRoute.
            </p>
          </div>

          {/* LLM Leaderboard */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">LLM Leaderboard</h2>
              <Badge tone="neutral">This Week</Badge>
            </div>
            <p className="text-sm text-[color:var(--muted-foreground)]">
              Compare the most popular models on OpenRoute
            </p>
            <div className="space-y-2">
              {query.data.modelLeaderboard.length ? query.data.modelLeaderboard.map((entry, index) => (
                <Link
                  key={entry.id}
                  className="flex items-center gap-4 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] px-4 py-3 transition hover:border-[color:var(--border-strong)]"
                  href={`/models/${entry.slug}`}
                >
                  <span className="w-6 text-center text-sm font-bold text-[color:var(--muted-foreground)]">
                    {index + 1}.
                  </span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[color:var(--panel-muted)] text-xs font-bold text-[color:var(--accent-400)]">
                    {entry.lab.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{entry.name}</p>
                    <p className="text-xs text-[color:var(--muted-foreground)]">
                      by <span className="text-[color:var(--accent-400)]">{entry.lab}</span>
                    </p>
                  </div>
                  <div className="text-right text-sm">
                    <span className="font-medium">{entry.tokens}</span>
                    <span className="ml-1 text-[color:var(--muted-foreground)]">tokens</span>
                  </div>
                  <span className="w-12 text-right text-sm font-medium text-[color:var(--badge-success-fg)]">
                    {entry.percentChange}
                  </span>
                </Link>
              )) : (
                <EmptyState title="No leaderboard data" description="Rankings data is not available yet." />
              )}
            </div>
          </section>

          {/* Market Share */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">Market Share</h2>
            <p className="text-sm text-[color:var(--muted-foreground)]">
              Compare OpenRoute token share by model author
            </p>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              {query.data.marketShare.map((entry) => (
                <div
                  key={entry.lab}
                  className="rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] px-4 py-3"
                >
                  <p className="text-sm font-medium">{entry.lab}</p>
                  <div className="mt-2 flex items-end gap-2">
                    <span className="text-2xl font-bold">{entry.percentage}%</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-[color:var(--panel-muted)]">
                    <div
                      className="h-full rounded-full bg-[color:var(--accent-500)]"
                      style={{ width: `${entry.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Categories */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">Categories</h2>
            <p className="text-sm text-[color:var(--muted-foreground)]">
              Compare models by usecase on OpenRoute
            </p>
            <div className="flex flex-wrap gap-2">
              {query.data.categories.map((cat) => (
                <Badge key={cat} tone="neutral">{cat}</Badge>
              ))}
            </div>
          </section>

          {/* Top Apps */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Top Apps</h2>
              <Link className="text-sm text-[color:var(--accent-400)] hover:underline" href="/apps">
                Browse all apps
              </Link>
            </div>
            <div className="space-y-2">
              {query.data.topApps.map((app, index) => (
                <div
                  key={app.id}
                  className="flex items-start gap-4 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] px-4 py-3"
                >
                  <span className="mt-0.5 w-6 text-center text-sm font-bold text-[color:var(--muted-foreground)]">
                    {index + 1}.
                  </span>
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-[color:var(--panel-muted)] text-xs font-bold text-[color:var(--accent-400)]">
                    {app.name.charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{app.name}</p>
                    <p className="mt-0.5 text-sm text-[color:var(--muted-foreground)]">{app.description}</p>
                  </div>
                  <div className="shrink-0 text-right text-sm">
                    <span className="font-medium">{app.tokens}</span>
                    <span className="ml-0.5 text-[color:var(--muted-foreground)]">tokens</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : null}
    </QueryState>
  );
}

export function AppsScreen() {
  const query = useAppsPageQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <div className="space-y-12">
          {/* Hero */}
          <div>
            <h1 className="text-4xl font-bold">App & Agent Rankings</h1>
          </div>

          {/* Most Popular */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Most Popular</h2>
            </div>
            <p className="text-sm text-[color:var(--muted-foreground)]">
              Largest public apps and agents opting into usage tracking on OpenRoute.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {query.data.entries.slice(0, 4).length ? query.data.entries.slice(0, 4).map((app) => (
                <div
                  key={app.id}
                  className="flex items-start gap-4 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-4 transition hover:border-[color:var(--border-strong)]"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[color:var(--panel-muted)] text-sm font-bold text-[color:var(--accent-400)]">
                    {app.name.charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold">{app.name}</h3>
                    <p className="mt-1 text-sm text-[color:var(--muted-foreground)] line-clamp-2">{app.summary}</p>
                    <p className="mt-2 text-xs text-[color:var(--muted-foreground)]">
                      <span className="font-medium text-[color:var(--foreground)]">{app.tokens}</span> tokens
                    </p>
                  </div>
                </div>
              )) : (
                <EmptyState title="No apps yet" description="No public apps are available at this time." />
              )}
            </div>
          </section>

          {/* Trending */}
          {query.data.trending.length > 0 ? (
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">Trending</h2>
              <p className="text-sm text-[color:var(--muted-foreground)]">Fastest growing this week</p>
              <div className="flex flex-wrap gap-3">
                {query.data.trending.map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center gap-3 rounded-full border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] px-4 py-2"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-[color:var(--panel-muted)] text-[10px] font-bold text-[color:var(--accent-400)]">
                      {app.name.charAt(0)}
                    </span>
                    <span className="text-sm font-medium">{app.name}</span>
                    <span className="text-xs text-[color:var(--muted-foreground)]">{app.tokens}</span>
                    <span className="text-xs font-semibold text-[color:var(--badge-success-fg)]">{app.percentChange}</span>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* Category Sections */}
          {query.data.categories.map((cat) => (
            <section key={cat.slug} className="space-y-3">
              <h3 className="text-xl font-semibold">{cat.title}</h3>
              <div className="space-y-2">
                {cat.entries.map((app, index) => (
                  <div
                    key={app.id}
                    className="flex items-start gap-4 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] px-4 py-3 transition hover:border-[color:var(--border-strong)]"
                  >
                    <span className="mt-0.5 w-5 text-sm font-bold text-[color:var(--muted-foreground)]">{index + 1}.</span>
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-[color:var(--panel-muted)] text-xs font-bold text-[color:var(--accent-400)]">
                      {app.name.charAt(0)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{app.name}</p>
                      <p className="mt-0.5 text-sm text-[color:var(--muted-foreground)] line-clamp-2">{app.summary}</p>
                    </div>
                    <span className="shrink-0 text-sm">
                      <span className="font-medium">{app.tokens}</span>
                      <span className="ml-0.5 text-[color:var(--muted-foreground)]">tokens</span>
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ))}

          {/* Global Ranking */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">Global Ranking</h2>
            <div className="space-y-2">
              {query.data.entries.map((app, index) => (
                <div
                  key={app.id}
                  className="flex items-start gap-4 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] px-4 py-3 transition hover:border-[color:var(--border-strong)]"
                >
                  <span className="mt-0.5 w-6 text-center text-sm font-bold text-[color:var(--muted-foreground)]">{index + 1}.</span>
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-[color:var(--panel-muted)] text-xs font-bold text-[color:var(--accent-400)]">
                    {app.name.charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{app.name}</p>
                    <p className="mt-0.5 text-sm text-[color:var(--muted-foreground)] line-clamp-2">{app.summary}</p>
                    {app.tags?.length ? (
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {app.tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-[color:var(--badge-neutral-bg)] px-2 py-0.5 text-[10px] text-[color:var(--badge-neutral-fg)]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                  <span className="shrink-0 text-sm">
                    <span className="font-medium">{app.tokens}</span>
                    <span className="ml-0.5 text-[color:var(--muted-foreground)]">tokens</span>
                  </span>
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-[color:var(--muted-foreground)]">
              1–{query.data.entries.length} of {query.data.entries.length}
            </p>
          </section>
        </div>
      ) : null}
    </QueryState>
  );
}

const MODEL_GROUPS = [
  {
    title: "Flagship models",
    models: [
      { lab: "Google", name: "Gemini 3.1 Pro" },
      { lab: "Anthropic", name: "Claude Opus 4.7" },
      { lab: "xAI", name: "Grok 3" },
      { lab: "OpenAI", name: "GPT-5.4" }
    ]
  },
  {
    title: "Best roleplay models",
    models: [
      { lab: "DeepSeek", name: "DeepSeek V3.2" },
      { lab: "Google", name: "Gemini 3 Flash" },
      { lab: "Mistral", name: "Mistral Large" }
    ]
  },
  {
    title: "Best coding models",
    models: [
      { lab: "Anthropic", name: "Claude Sonnet 4.6" },
      { lab: "Google", name: "Gemini 3.1 Pro" },
      { lab: "xAI", name: "Grok 3" },
      { lab: "OpenAI", name: "GPT-5.4" }
    ]
  },
  {
    title: "Reasoning models",
    models: [
      { lab: "Google", name: "Gemini 3.1 Pro" },
      { lab: "DeepSeek", name: "DeepSeek R1" },
      { lab: "xAI", name: "Grok 3" },
      { lab: "OpenAI", name: "o3" }
    ]
  }
];

const PROMPT_STARTERS = [
  { title: "Car Wash Test", hint: "Should you walk or drive?" },
  { title: "9.9 vs 9.11", hint: "Which one is larger?" },
  { title: "Strawberry Test", hint: "How many r's are in the word" },
  { title: "Poem Riddle", hint: "Compose a 12-line poem" },
  { title: "Personal Finance", hint: "Draft up a portfolio management proposal" },
  { title: "Anagram Challenge", hint: "Unscramble letters to form a word." },
  { title: "The Missing Dollar", hint: "A classic logic puzzle involving money." },
  { title: "Career Development", hint: "Create a professional growth roadmap." },
  { title: "Small Business Strategy", hint: "Develop a business expansion plan." },
  { title: "Healthy Lifestyle", hint: "Design a balanced diet and exercise regimen." },
  { title: "Word Transformation", hint: "Change one word into another by altering one letter at a time." },
  { title: "Palindrome Quest", hint: "Find the smallest palindrome greater than a given number." }
];

export function ChatScreen() {
  return (
    <div className="mx-auto max-w-3xl space-y-10 py-6">
      {/* Model groups */}
      <div className="space-y-6">
        {MODEL_GROUPS.map((group) => (
          <div key={group.title} className="space-y-2">
            <h3 className="text-sm font-semibold text-[color:var(--muted-foreground)]">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.models.map((model) => (
                <button
                  key={`${group.title}-${model.name}`}
                  className="flex items-center gap-2 rounded-full border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] px-3 py-1.5 text-sm transition hover:border-[color:var(--border-strong)]"
                  type="button"
                >
                  <span className="flex size-5 items-center justify-center rounded-sm bg-[color:var(--panel-muted)] text-[10px] font-bold text-[color:var(--accent-400)]">
                    {model.lab.charAt(0)}
                  </span>
                  {model.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Prompt starters */}
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {PROMPT_STARTERS.map((starter) => (
          <button
            key={starter.title}
            className="rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-3 text-left transition hover:border-[color:var(--border-strong)]"
            type="button"
          >
            <p className="text-sm font-semibold">{starter.title}</p>
            <p className="mt-0.5 text-xs text-[color:var(--muted-foreground)]">{starter.hint}</p>
          </button>
        ))}
      </div>

      {/* Chat input */}
      <div className="sticky bottom-4 space-y-3">
        <div className="flex items-center gap-2 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] px-4 py-3 shadow-lg">
          <input
            className="min-w-0 flex-1 bg-transparent text-sm text-[color:var(--foreground)] placeholder:text-[color:var(--muted-foreground)] focus:outline-none"
            disabled
            placeholder="Ask anything... (sign in to chat)"
            type="text"
          />
          <Button disabled>
            <ArrowRight className="size-4" />
          </Button>
        </div>
        <p className="text-center text-xs text-[color:var(--muted-foreground)]">
          <Link className="text-[color:var(--accent-400)] hover:underline" href="/dashboard/playground">
            Open full playground
          </Link>{" "}
          for presets, routing policies, usage telemetry, and code export.
        </p>
      </div>
    </div>
  );
}

export function AnnouncementsScreen() {
  const query = useAnnouncementsQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold">Announcements</h1>
            <p className="mt-2 text-[color:var(--muted-foreground)]">
              Product updates, new features, and platform improvements.
            </p>
          </div>
          <div className="divide-y divide-[color:var(--border-soft)]">
            {query.data.map((item, index) => (
              <Link
                key={item.id}
                href={`/announcements/${item.slug ?? item.id}`}
                className="group block py-6 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-3 text-xs text-[color:var(--muted-foreground)]">
                  <Badge tone={item.category === "Product" ? "info" : "warning"}>{item.category}</Badge>
                  <time dateTime={item.publishedAt}>
                    {new Date(item.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </time>
                  {index === 0 ? <Badge tone="success">New</Badge> : null}
                </div>
                <h3 className="mt-2 text-lg font-semibold group-hover:text-[color:var(--accent-400)] transition">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-[color:var(--muted-foreground)] line-clamp-2">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link href="/announcements/all">
              <Button variant="secondary">View all announcements</Button>
            </Link>
          </div>
        </div>
      ) : null}
    </QueryState>
  );
}

export function ProvidersScreen() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Providers</h1>
        <p className="mt-2 text-[color:var(--muted-foreground)]">
          Browse the network of model providers available on OpenRoute.
        </p>
      </div>
      <p className="text-sm text-[color:var(--muted-foreground)]">
        Showing <strong className="text-[color:var(--foreground)]">{PROVIDER_LIST.length}</strong> providers
      </p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PROVIDER_LIST.map((provider) => (
          <div
            key={provider.name}
            className="rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-4 transition hover:border-[color:var(--border-strong)]"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[color:var(--panel-muted)] text-sm font-bold text-[color:var(--accent-400)]">
                {provider.name.charAt(0)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate font-semibold">{provider.name}</h3>
                  {provider.region ? (
                    <span className="text-xs text-[color:var(--muted-foreground)]">{provider.region}</span>
                  ) : null}
                </div>
                <p className="text-xs text-[color:var(--muted-foreground)]">
                  {provider.models} MODELS{provider.free > 0 ? ` · ${provider.free} FREE` : ""}
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-4 text-xs text-[color:var(--muted-foreground)]">
              <span>Daily: <strong className="text-[color:var(--foreground)]">{provider.daily}</strong></span>
              <span>Monthly: <strong className="text-[color:var(--foreground)]">{provider.monthly}</strong></span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {provider.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-[color:var(--badge-neutral-bg)] px-2 py-0.5 text-[10px] text-[color:var(--badge-neutral-fg)]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
