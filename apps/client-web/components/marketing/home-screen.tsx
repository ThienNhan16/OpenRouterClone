"use client";

import Link from "next/link";

import { ArrowRight, Globe, Shield, TrendingUp, Zap } from "lucide-react";

import { Badge, Button, Card, SectionHeading } from "@openroute/ui";

import { useHomePageQuery } from "@/hooks/use-public-queries";
import { trackAnalyticsEvent } from "@/lib/analytics";
import { QueryState } from "@/components/query-state";

const providerNames = [
  "Microsoft", "NVIDIA", "Meta", "Google", "Amazon", "DeepSeek",
  "Qwen", "Moonshot", "MiniMax", "xAI", "Mistral", "Anthropic",
  "OpenAI", "Cohere", "Perplexity", "NousResearch", "Together",
  "Inflection"
];

export function HomeScreen() {
  const query = useHomePageQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <>
          {/* Hero */}
          <section className="hero-grid rounded-3xl px-8 py-16 text-center md:px-12 md:py-24">
            <div className="relative z-10 mx-auto max-w-4xl space-y-6">
              <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
                The Unified Interface
                <br />
                For LLMs
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-[color:var(--muted-foreground)]">
                Better <Link href="/models?order=pricing-low-to-high" className="underline underline-offset-4 hover:text-[color:var(--foreground)]">prices</Link>, better{" "}
                <Link href="/docs" className="underline underline-offset-4 hover:text-[color:var(--foreground)]">uptime</Link>, no subscriptions.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link href="/signup">
                  <Button onClick={() => trackAnalyticsEvent("hero_get_api_key_clicked", { destination: "/signup" })}>
                    Get API Key
                  </Button>
                </Link>
                <Link href="/models">
                  <Button onClick={() => trackAnalyticsEvent("hero_explore_models_clicked", { destination: "/models" })} variant="secondary">
                    Explore Models
                    <ArrowRight className="ml-2 size-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </section>

          {/* Stats strip */}
          <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { value: query.data.stats.totalRequests, label: "Monthly Tokens" },
              { value: query.data.stats.averageLatency, label: "Global Users" },
              { value: query.data.stats.providersConnected, label: "Active Providers" },
              { value: query.data.stats.modelsOnline, label: "Models" }
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-5 text-center">
                <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">{stat.label}</p>
              </div>
            ))}
          </section>

          {/* Provider logo strip */}
          <section className="overflow-hidden">
            <div className="flex items-center gap-6 overflow-x-auto pb-2 scrollbar-hide">
              {providerNames.map((name) => (
                <Link
                  key={name}
                  href="/models"
                  className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-[color:var(--muted-foreground)] transition hover:bg-[color:var(--panel-muted)] hover:text-[color:var(--foreground)]"
                >
                  <span className="flex size-6 items-center justify-center rounded bg-[color:var(--panel-muted)] text-[10px] font-bold text-[color:var(--accent-400)]">
                    {name.slice(0, 2).toUpperCase()}
                  </span>
                  {name}
                </Link>
              ))}
            </div>
          </section>

          {/* Value propositions */}
          <section className="grid gap-5 lg:grid-cols-3">
            <Link href="/docs" className="group">
              <Card className="h-full space-y-4 transition group-hover:border-[color:var(--accent-500)]">
                <div className="flex size-10 items-center justify-center rounded-xl bg-[color:var(--accent-200)]">
                  <Globe className="size-5 text-[color:var(--accent-400)]" />
                </div>
                <h3 className="text-xl font-semibold">Higher Availability</h3>
                <p className="text-sm text-[color:var(--muted-foreground)]">
                  Reliable AI models via our distributed infrastructure.
                  Fall back to other providers when one goes down.
                </p>
                <span className="inline-flex items-center gap-1 text-sm text-[color:var(--accent-400)]">
                  Learn more <ArrowRight className="size-3.5" />
                </span>
              </Card>
            </Link>
            <Link href="/docs" className="group">
              <Card className="h-full space-y-4 transition group-hover:border-[color:var(--accent-500)]">
                <div className="flex size-10 items-center justify-center rounded-xl bg-[color:var(--accent-200)]">
                  <Zap className="size-5 text-[color:var(--accent-400)]" />
                </div>
                <h3 className="text-xl font-semibold">Price and Performance</h3>
                <p className="text-sm text-[color:var(--muted-foreground)]">
                  Keep costs in check without sacrificing speed.
                  OpenRoute runs at the edge for minimal latency between your users and their inference.
                </p>
                <span className="inline-flex items-center gap-1 text-sm text-[color:var(--accent-400)]">
                  Learn more <ArrowRight className="size-3.5" />
                </span>
              </Card>
            </Link>
            <Link href="/docs" className="group">
              <Card className="h-full space-y-4 transition group-hover:border-[color:var(--accent-500)]">
                <div className="flex size-10 items-center justify-center rounded-xl bg-[color:var(--accent-200)]">
                  <Shield className="size-5 text-[color:var(--accent-400)]" />
                </div>
                <h3 className="text-xl font-semibold">Custom Data Policies</h3>
                <p className="text-sm text-[color:var(--muted-foreground)]">
                  Protect your organization with fine grained data policies.
                  Ensure prompts only go to the models and providers you trust.
                </p>
                <span className="inline-flex items-center gap-1 text-sm text-[color:var(--accent-400)]">
                  View docs <ArrowRight className="size-3.5" />
                </span>
              </Card>
            </Link>
          </section>

          {/* Featured Models */}
          <section className="space-y-6">
            <div className="flex items-end justify-between">
              <div>
                <Link href="/models?order=top-weekly" className="text-sm font-medium text-[color:var(--accent-400)] hover:underline">
                  Featured Models
                </Link>
                <p className="mt-1 text-2xl font-bold md:text-3xl">
                  300+ active models on 60+{" "}
                  <span className="text-[color:var(--muted-foreground)]">providers</span>
                </p>
              </div>
              <Link href="/models?order=top-weekly">
                <Button variant="ghost" className="text-sm">
                  View all <ArrowRight className="ml-1 size-3.5" />
                </Button>
              </Link>
            </div>
            <div className="grid gap-3">
              {query.data.featuredModels.map((model) => (
                <Link
                  key={model.id}
                  href={`/models/${model.slug}`}
                  className="group flex items-center gap-4 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-4 transition hover:border-[color:var(--accent-500)]"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[color:var(--panel-muted)] text-xs font-bold text-[color:var(--accent-400)]">
                    {model.lab.slice(0, 2).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate font-semibold">{model.name}</h3>
                      {model.isNew ? <Badge tone="success">New</Badge> : null}
                    </div>
                    <p className="text-sm text-[color:var(--muted-foreground)]">by {model.lab}</p>
                  </div>
                  <div className="hidden items-center gap-6 text-sm sm:flex">
                    <div className="text-right">
                      <p className="text-xs text-[color:var(--muted-foreground)]">Tokens</p>
                      <p className="font-medium">{model.weeklyTokens ?? "—"}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-[color:var(--muted-foreground)]">Weekly Trend</p>
                      <p className={`flex items-center gap-1 font-medium ${
                        model.weeklyTrend && model.weeklyTrend !== "--" && model.weeklyTrend.startsWith("+")
                          ? "text-[color:var(--badge-success-fg)]"
                          : "text-[color:var(--muted-foreground)]"
                      }`}>
                        {model.weeklyTrend && model.weeklyTrend !== "--" && model.weeklyTrend.startsWith("+") ? (
                          <TrendingUp className="size-3.5" />
                        ) : null}
                        {model.weeklyTrend ?? "--"}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="size-4 shrink-0 text-[color:var(--muted-foreground)] transition group-hover:text-[color:var(--foreground)]" />
                </Link>
              ))}
            </div>
          </section>

          {/* Featured Agents */}
          <section className="space-y-6">
            <div className="flex items-end justify-between">
              <div>
                <Link href="/apps" className="text-sm font-medium text-[color:var(--accent-400)] hover:underline">
                  Featured Agents
                </Link>
                <p className="mt-1 text-2xl font-bold md:text-3xl">
                  250k+ apps using OpenRoute with{" "}
                  <span className="text-[color:var(--muted-foreground)]">4.2M+ users globally</span>
                </p>
              </div>
              <Link href="/apps">
                <Button variant="ghost" className="text-sm">
                  View all <ArrowRight className="ml-1 size-3.5" />
                </Button>
              </Link>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {query.data.featuredApps.map((app) => (
                <Link key={app.id} href={app.url ?? app.route} className="group">
                  <Card className="h-full space-y-3 transition group-hover:border-[color:var(--accent-500)]">
                    <div className="flex h-32 items-center justify-center rounded-xl bg-[color:var(--panel-muted)]">
                      <span className="text-4xl font-bold text-[color:var(--accent-400)] opacity-30">{app.name.charAt(0)}</span>
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-[color:var(--muted-foreground)]">{app.maker ?? app.name}</p>
                        <h3 className="text-lg font-semibold">{app.name}</h3>
                      </div>
                      {app.tokens ? (
                        <span className="mt-1 shrink-0 text-xs text-[color:var(--muted-foreground)]">{app.tokens} tokens</span>
                      ) : null}
                    </div>
                    <p className="text-sm text-[color:var(--muted-foreground)]">{app.summary}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          {/* Explore Models + Rankings links */}
          <section className="grid gap-5 lg:grid-cols-2">
            <Link href="/models" className="group">
              <Card className="h-full space-y-3 transition group-hover:border-[color:var(--accent-500)]">
                <h3 className="text-xl font-semibold">Explore Models</h3>
                <p className="text-sm text-[color:var(--muted-foreground)]">
                  Discover AI models across our collection, from all major labs and providers.
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-[color:var(--accent-400)]">
                  View models <ArrowRight className="size-3.5" />
                </span>
              </Card>
            </Link>
            <Link href="/rankings" className="group">
              <Card className="h-full space-y-3 transition group-hover:border-[color:var(--accent-500)]">
                <h3 className="text-xl font-semibold">Model & App Rankings</h3>
                <p className="text-sm text-[color:var(--muted-foreground)]">
                  Explore token usage across models, labs, and public applications.
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-[color:var(--accent-400)]">
                  View rankings <ArrowRight className="size-3.5" />
                </span>
              </Card>
            </Link>
          </section>

          {/* 3-step onboarding */}
          <section className="space-y-8">
            <div className="grid gap-5 lg:grid-cols-3">
              {/* Step 1: Signup */}
              <Card className="space-y-4">
                <div className="flex size-8 items-center justify-center rounded-full bg-[color:var(--accent-600)] text-sm font-bold text-white">
                  1
                </div>
                <h3 className="text-lg font-semibold">Signup</h3>
                <p className="text-sm text-[color:var(--muted-foreground)]">
                  Create an account to get started. You can set up an org for your team later.
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-[color:var(--panel-muted)] text-xs font-bold text-[color:var(--muted-foreground)]">G</span>
                  <span className="flex size-9 items-center justify-center rounded-lg bg-[color:var(--panel-muted)] text-xs font-bold text-[color:var(--muted-foreground)]">GH</span>
                  <span className="flex size-9 items-center justify-center rounded-lg bg-[color:var(--panel-muted)] text-xs font-bold text-[color:var(--muted-foreground)]">M</span>
                </div>
              </Card>
              {/* Step 2: Buy credits */}
              <Card className="space-y-4">
                <div className="flex size-8 items-center justify-center rounded-full bg-[color:var(--accent-600)] text-sm font-bold text-white">
                  2
                </div>
                <h3 className="text-lg font-semibold">Buy credits</h3>
                <p className="text-sm text-[color:var(--muted-foreground)]">
                  Credits can be used with any model or provider.
                </p>
                <div className="flex items-end gap-1 pt-2">
                  {[40, 65, 45, 80, 60, 90, 75, 95, 70, 85].map((h, i) => (
                    <div
                      key={i}
                      className="w-full rounded-t bg-[color:var(--accent-500)] opacity-60"
                      style={{ height: `${h}px` }}
                    />
                  ))}
                </div>
              </Card>
              {/* Step 3: Get API key */}
              <Card className="space-y-4">
                <div className="flex size-8 items-center justify-center rounded-full bg-[color:var(--accent-600)] text-sm font-bold text-white">
                  3
                </div>
                <h3 className="text-lg font-semibold">Get your API key</h3>
                <p className="text-sm text-[color:var(--muted-foreground)]">
                  Create an API key and start making requests.{" "}
                  <Link href="/docs" className="text-[color:var(--accent-400)] hover:underline">Fully OpenAI compatible</Link>.
                </p>
                <div className="rounded-lg bg-[color:var(--code-bg)] border border-[color:var(--code-border)] p-3 font-mono text-sm text-[color:var(--code-foreground)]">
                  <span className="text-[color:var(--muted-foreground)]">OPENROUTE_API_KEY</span>
                  <span className="ml-1">••••••••••••••••</span>
                </div>
              </Card>
            </div>
          </section>

          {/* Announcements */}
          <section className="space-y-6">
            <SectionHeading
              eyebrow="Recent Announcements"
              title=""
              actions={
                <Link href="/announcements">
                  <Button variant="ghost" className="text-sm">
                    View all <ArrowRight className="ml-1 size-3.5" />
                  </Button>
                </Link>
              }
            />
            <div className="grid gap-5 lg:grid-cols-3">
              {query.data.announcements.map((item, index) => (
                <Link key={item.id} href="/announcements" className="group">
                  <Card className="h-full space-y-3 transition group-hover:border-[color:var(--accent-500)]">
                    <h3 className="text-base font-semibold">{item.title}</h3>
                    <p className="text-sm text-[color:var(--muted-foreground)]">{item.summary}</p>
                    <div className="flex items-center gap-3">
                      <p className="text-xs text-[color:var(--muted-foreground)]">
                        {new Date(item.publishedAt).toLocaleDateString("en-US", { month: "numeric", day: "numeric", year: "numeric" })}
                      </p>
                      {index === 0 ? <Badge tone="success">New</Badge> : null}
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        </>
      ) : null}
    </QueryState>
  );
}
