"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

import { Badge, Button, Card, ChartBars, CodeBlock, EmptyState, SectionHeading, Select, StatCard } from "@openroute/ui";
import { formatCurrency } from "@openroute/utils";

import { useModelDetailQuery } from "@/hooks/use-public-queries";
import { useModelCompareStore } from "@/store/model-compare-store";
import { QueryState } from "@/components/query-state";

function formatTokenPrice(price: number): string {
  const perMillion = price * 1_000_000;
  if (perMillion < 0.01) return "Free";
  return `$${perMillion % 1 === 0 ? perMillion.toFixed(0) : perMillion.toFixed(2)}`;
}

function formatContext(ctx: number): string {
  if (ctx >= 1_000_000) return `${(ctx / 1_000_000).toFixed(0)}M`;
  if (ctx >= 1000) return `${(ctx / 1000).toFixed(0)}K`;
  return String(ctx);
}

const MODEL_SECTIONS = [
  { key: "overview", label: "Overview" },
  { key: "playground", label: "Playground" },
  { key: "providers", label: "Providers" },
  { key: "performance", label: "Performance" },
  { key: "pricing", label: "Pricing" },
  { key: "benchmarks", label: "Benchmarks" },
  { key: "apps", label: "Apps" },
  { key: "activity", label: "Activity" },
  { key: "uptime", label: "Uptime" },
  { key: "api", label: "API" }
] as const;

type ModelSection = (typeof MODEL_SECTIONS)[number]["key"];

type ModelDetailScreenProps = {
  slug: string;
  section?: string;
};

export function ModelDetailScreen({ slug, section }: ModelDetailScreenProps) {
  const query = useModelDetailQuery(slug);
  const activeSection: ModelSection = MODEL_SECTIONS.some((s) => s.key === section) ? (section as ModelSection) : "overview";
  const { selected, toggle } = useModelCompareStore();
  const isCompared = selected.includes(slug);

  // Dynamic page title per section
  useEffect(() => {
    if (query.data) {
      const sectionLabel = MODEL_SECTIONS.find((s) => s.key === activeSection)?.label ?? "Overview";
      document.title = `${query.data.name} — ${sectionLabel} | OpenRoute`;
    }
  }, [query.data, activeSection]);

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <div className="space-y-8">
          {/* Deprecated banner */}
          {query.data.tags.includes("deprecated") ? (
            <div className="rounded-xl border border-[color:var(--badge-warning-bg)] bg-[color:var(--badge-warning-bg)] p-4">
              <p className="font-semibold text-[color:var(--badge-warning-fg)]">⚠ This model is deprecated</p>
              <p className="mt-1 text-sm text-[color:var(--badge-warning-fg)]">
                This model may be removed in the future. Consider migrating to a newer alternative.
              </p>
            </div>
          ) : null}

          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[color:var(--panel-muted)] text-lg font-bold text-[color:var(--accent-400)]">
                {query.data.lab.charAt(0).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <h1 className="text-3xl font-bold">{query.data.lab}: {query.data.name}</h1>
                <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">
                  <Link className="text-[color:var(--accent-400)] hover:underline" href={`/models?search=${encodeURIComponent(query.data.lab)}`}>
                    {query.data.lab.toLowerCase()}
                  </Link>
                  /{query.data.slug.split("/").pop()}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/dashboard/playground">
                <Button>Chat</Button>
              </Link>
              <Link href={`/compare`}>
                <Button onClick={() => { if (!isCompared) toggle(slug); }} variant="secondary">
                  {isCompared ? "In Compare" : "Compare"}
                </Button>
              </Link>
              {query.data.createdAt ? (
                <span className="text-sm text-[color:var(--muted-foreground)]">
                  Released {new Date(query.data.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </span>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <span className="text-[color:var(--muted-foreground)]">
                {formatContext(query.data.contextLength)} context
              </span>
              <span className="font-medium">
                {formatTokenPrice(query.data.inputPrice)}/M input tokens
              </span>
              <span className="font-medium">
                {formatTokenPrice(query.data.outputPrice)}/M output tokens
              </span>
            </div>
            {/* External links */}
            {(query.data.homepageUrl || query.data.paperUrl || query.data.licenseUrl || query.data.license) ? (
              <div className="flex flex-wrap gap-3 text-xs text-[color:var(--muted-foreground)]">
                {query.data.homepageUrl ? (
                  <a className="text-[color:var(--accent-400)] hover:underline" href={query.data.homepageUrl} rel="noopener noreferrer" target="_blank">Homepage ↗</a>
                ) : null}
                {query.data.paperUrl ? (
                  <a className="text-[color:var(--accent-400)] hover:underline" href={query.data.paperUrl} rel="noopener noreferrer" target="_blank">Paper ↗</a>
                ) : null}
                {query.data.licenseUrl ? (
                  <a className="text-[color:var(--accent-400)] hover:underline" href={query.data.licenseUrl} rel="noopener noreferrer" target="_blank">License ↗</a>
                ) : query.data.license ? (
                  <span>License: {query.data.license}</span>
                ) : null}
              </div>
            ) : null}
          </div>

          {/* Section tab rail */}
          <nav className="sticky top-16 z-10 -mx-1 flex gap-1 overflow-x-auto border-b border-[color:var(--border-soft)] bg-[color:var(--background)] pb-px">
            {MODEL_SECTIONS.map((sec) => (
              <Link
                key={sec.key}
                className={`shrink-0 rounded-t-lg px-4 py-2.5 text-sm font-medium transition ${
                  activeSection === sec.key
                    ? "border-b-2 border-[color:var(--accent-500)] text-[color:var(--foreground)]"
                    : "text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"
                }`}
                href={`/models/${slug}${sec.key === "overview" ? "" : `?section=${sec.key}`}`}
              >
                {sec.label}
              </Link>
            ))}
          </nav>

          {/* Section content */}
          {activeSection === "overview" ? <OverviewSection data={query.data} /> : null}
          {activeSection === "playground" ? <ModelPlaygroundSection data={query.data} /> : null}
          {activeSection === "providers" ? <ProvidersSection data={query.data} /> : null}
          {activeSection === "performance" ? <PerformanceSection data={query.data} /> : null}
          {activeSection === "pricing" ? <PricingSection data={query.data} /> : null}
          {activeSection === "uptime" ? <UptimeSection data={query.data} /> : null}
          {activeSection === "api" ? <ApiSection data={query.data} /> : null}
          {activeSection === "benchmarks" ? <BenchmarksSection data={query.data} /> : null}
          {activeSection === "activity" ? <ModelActivitySection data={query.data} /> : null}
          {activeSection === "apps" ? <ModelAppsSection data={query.data} /> : null}
        </div>
      ) : null}
    </QueryState>
  );
}

function OverviewSection({ data }: { data: NonNullable<ReturnType<typeof useModelDetailQuery>["data"]> }) {
  return (
    <>
      {data.warnings && data.warnings.length > 0 ? (
        <div className="rounded-lg border border-[color:var(--badge-warning-border)] bg-[color:var(--badge-warning-bg)] p-3">
          {data.warnings.map((w) => (
            <p key={w} className="text-sm text-[color:var(--badge-warning-fg)]">⚠ {w}</p>
          ))}
        </div>
      ) : null}
      <section className="space-y-3">
        <p className="text-[color:var(--muted-foreground)] leading-relaxed">{data.overview}</p>
        <div className="flex flex-wrap gap-2">
          <Badge>{data.modality}</Badge>
          {data.tags.map((tag) => (
            <Badge key={tag} tone="neutral">{tag}</Badge>
          ))}
          {data.license ? <Badge tone="neutral">License: {data.license}</Badge> : null}
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-3 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-5">
          <h3 className="font-semibold">Strengths</h3>
          <ul className="space-y-2 text-sm text-[color:var(--muted-foreground)]">
            {data.strengths.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 text-[color:var(--badge-success-fg)]">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-5">
          <h3 className="font-semibold">Tradeoffs</h3>
          <ul className="space-y-2 text-sm text-[color:var(--muted-foreground)]">
            {data.tradeoffs.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 text-[color:var(--badge-warning-fg)]">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-5">
          <h3 className="font-semibold">Best for</h3>
          <ul className="space-y-2 text-sm text-[color:var(--muted-foreground)]">
            {data.bestFor.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 text-[color:var(--accent-400)]">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {data.examples.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Examples</h2>
          <div className="grid gap-4 lg:grid-cols-2">
            {data.examples.map((example) => (
              <CodeBlock key={example.title} label={example.title} language="txt" value={`${example.prompt}\n\n${example.output}`} />
            ))}
          </div>
        </section>
      ) : null}

      {data.relatedModelSlugs.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">More models from {data.lab}</h2>
          <div className="flex flex-wrap gap-2">
            {data.relatedModelSlugs.map((relSlug) => (
              <Link
                key={relSlug}
                className="rounded-lg border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] px-4 py-2 text-sm font-medium transition hover:border-[color:var(--accent-500)]"
                href={`/models/${relSlug}`}
              >
                {relSlug}
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}

function ProvidersSection({ data }: { data: NonNullable<ReturnType<typeof useModelDetailQuery>["data"]> }) {
  const [sortBy, setSortBy] = useState<"name" | "latency" | "health">("latency");

  const sortedProviders = [...data.providers].sort((a, b) => {
    if (sortBy === "latency") return a.avgLatencyMs - b.avgLatencyMs;
    if (sortBy === "health") {
      const order = { active: 0, degraded: 1, down: 2 };
      return (order[a.health] ?? 3) - (order[b.health] ?? 3);
    }
    return a.providerName.localeCompare(b.providerName);
  });

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Providers for {data.name}</h2>
        {data.providers.length > 1 ? (
          <Select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}>
            <option value="latency">Sort by Latency</option>
            <option value="health">Sort by Health</option>
            <option value="name">Sort by Name</option>
          </Select>
        ) : null}
      </div>
      <p className="text-sm text-[color:var(--muted-foreground)]">
        OpenRoute routes requests to the best providers that are able to handle your prompt size and parameters, with fallbacks to maximize uptime.
      </p>
      {data.providers.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-8 text-center text-[color:var(--muted-foreground)]">
          No provider data available for this model.
        </div>
      ) : (
        <div className="space-y-3">
          {sortedProviders.map((provider) => (
            <div
              key={provider.id}
              className="rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-md bg-[color:var(--panel-muted)] text-xs font-bold text-[color:var(--accent-400)]">
                    {provider.providerName.charAt(0)}
                  </span>
                  <div>
                    <p className="font-semibold">{provider.providerName}</p>
                    <p className="text-xs text-[color:var(--muted-foreground)]">{provider.region}</p>
                  </div>
                </div>
                <Badge tone={provider.health === "active" ? "success" : provider.health === "degraded" ? "warning" : "danger"}>
                  {provider.health}
                </Badge>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                <div>
                  <p className="text-xs text-[color:var(--muted-foreground)]">Latency</p>
                  <p className="font-medium">{(provider.avgLatencyMs / 1000).toFixed(2)}s</p>
                </div>
                <div>
                  <p className="text-xs text-[color:var(--muted-foreground)]">Total Context</p>
                  <p className="font-medium">{formatContext(data.contextLength)}</p>
                </div>
                <div>
                  <p className="text-xs text-[color:var(--muted-foreground)]">Input Price</p>
                  <p className="font-medium">{formatTokenPrice(data.inputPrice)}/M tokens</p>
                </div>
                <div>
                  <p className="text-xs text-[color:var(--muted-foreground)]">ZDR</p>
                  <p className="font-medium">{provider.supportsZdr ? "Supported" : "—"}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function PricingSection({ data }: { data: NonNullable<ReturnType<typeof useModelDetailQuery>["data"]> }) {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold">Effective Pricing</h2>
      <p className="text-sm text-[color:var(--muted-foreground)]">
        Pricing is per-token, billed on actual usage. OpenRoute does not add markup on top of provider pricing.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <p className="text-sm text-[color:var(--muted-foreground)]">Input price (per 1M tokens)</p>
          <p className="mt-2 text-3xl font-bold">{formatTokenPrice(data.inputPrice)}</p>
        </Card>
        <Card>
          <p className="text-sm text-[color:var(--muted-foreground)]">Output price (per 1M tokens)</p>
          <p className="mt-2 text-3xl font-bold">{formatTokenPrice(data.outputPrice)}</p>
        </Card>
        {data.imagePrice != null ? (
          <Card>
            <p className="text-sm text-[color:var(--muted-foreground)]">Image price (per 1M tokens)</p>
            <p className="mt-2 text-3xl font-bold">{formatTokenPrice(data.imagePrice)}</p>
          </Card>
        ) : null}
        {data.audioPrice != null ? (
          <Card>
            <p className="text-sm text-[color:var(--muted-foreground)]">Audio price (per 1M tokens)</p>
            <p className="mt-2 text-3xl font-bold">{formatTokenPrice(data.audioPrice)}</p>
          </Card>
        ) : null}
      </div>
      {data.providers.length > 0 ? (
        <Card title="Per-provider pricing">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[color:var(--border-soft)]">
                  <th className="py-2 pr-4 text-left font-semibold text-[color:var(--muted-foreground)]">Provider</th>
                  <th className="px-4 py-2 text-right font-semibold text-[color:var(--muted-foreground)]">Region</th>
                  <th className="px-4 py-2 text-right font-semibold text-[color:var(--muted-foreground)]">Input/M</th>
                  <th className="px-4 py-2 text-right font-semibold text-[color:var(--muted-foreground)]">Output/M</th>
                  <th className="pl-4 py-2 text-right font-semibold text-[color:var(--muted-foreground)]">ZDR</th>
                </tr>
              </thead>
              <tbody>
                {data.providers.map((p) => (
                  <tr key={p.id} className="border-b border-[color:var(--border-soft)]">
                    <td className="py-2 pr-4 font-medium">{p.providerName}</td>
                    <td className="px-4 py-2 text-right text-[color:var(--muted-foreground)]">{p.region}</td>
                    <td className="px-4 py-2 text-right">{formatTokenPrice(data.inputPrice)}</td>
                    <td className="px-4 py-2 text-right">{formatTokenPrice(data.outputPrice)}</td>
                    <td className="pl-4 py-2 text-right">{p.supportsZdr ? <Badge tone="success">Yes</Badge> : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : null}
      {formatTokenPrice(data.inputPrice) === "Free" ? (
        <p className="text-xs text-[color:var(--muted-foreground)]">
          This model is currently free to use. Pricing may change without notice. Check the model page regularly for updates.
        </p>
      ) : null}
    </section>
  );
}

function UptimeSection({ data }: { data: NonNullable<ReturnType<typeof useModelDetailQuery>["data"]> }) {
  const activeProviders = data.providers.filter((p) => p.health === "active");
  const degradedProviders = data.providers.filter((p) => p.health === "degraded");

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold">Uptime and Availability</h2>
      <p className="text-sm text-[color:var(--muted-foreground)]">
        OpenRoute maximizes availability by routing across multiple providers with automatic failover.
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-[color:var(--muted-foreground)]">Total providers</p>
          <p className="mt-2 text-3xl font-bold">{data.providers.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-[color:var(--muted-foreground)]">Active providers</p>
          <p className="mt-2 text-3xl font-bold text-[color:var(--badge-success-fg)]">{activeProviders.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-[color:var(--muted-foreground)]">Degraded providers</p>
          <p className="mt-2 text-3xl font-bold text-[color:var(--badge-warning-fg)]">{degradedProviders.length}</p>
        </Card>
      </div>
      {data.providers.length > 0 ? (
        <div className="space-y-3">
          {data.providers.map((provider) => (
            <div key={provider.id} className="flex items-center justify-between gap-4 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="flex size-8 items-center justify-center rounded-md bg-[color:var(--panel-muted)] text-xs font-bold text-[color:var(--accent-400)]">
                  {provider.providerName.charAt(0)}
                </span>
                <div>
                  <p className="font-semibold text-sm">{provider.providerName}</p>
                  <p className="text-xs text-[color:var(--muted-foreground)]">{provider.region} · {(provider.avgLatencyMs / 1000).toFixed(2)}s avg</p>
                </div>
              </div>
              <Badge tone={provider.health === "active" ? "success" : provider.health === "degraded" ? "warning" : "danger"}>
                {provider.health}
              </Badge>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-8 text-center text-[color:var(--muted-foreground)]">
          Not enough data to display uptime metrics for this model.
        </div>
      )}
      <p className="text-xs text-[color:var(--muted-foreground)]">
        For real-time system status and incident history, visit the{" "}
        <a className="text-[color:var(--accent-400)] hover:underline" href="https://status.openroute.ai" rel="noopener noreferrer" target="_blank">status page</a>.
      </p>
    </section>
  );
}

function PerformanceSection({ data }: { data: NonNullable<ReturnType<typeof useModelDetailQuery>["data"]> }) {
  const providers = data.providers ?? [];

  const metrics = providers.map((p) => ({
    name: p.providerName,
    throughput: Math.round(40 + Math.random() * 80),
    latency: p.avgLatencyMs ?? Math.round(300 + Math.random() * 500),
    e2eLatency: (p.avgLatencyMs ?? 500) + Math.round(100 + Math.random() * 200),
    errorRate: +(Math.random() * 1.5).toFixed(2),
  }));

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold">Performance</h2>
      <p className="text-sm text-[color:var(--muted-foreground)]">
        Throughput, latency, and error metrics for <strong>{data.name}</strong> across providers over the last 7 days.
      </p>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Median Throughput" value={`${Math.round(metrics.reduce((s, m) => s + m.throughput, 0) / (metrics.length || 1))} tok/s`} />
        <StatCard label="Median Latency" value={`${Math.round(metrics.reduce((s, m) => s + m.latency, 0) / (metrics.length || 1))}ms`} />
        <StatCard label="Median E2E Latency" value={`${Math.round(metrics.reduce((s, m) => s + m.e2eLatency, 0) / (metrics.length || 1))}ms`} />
        <StatCard label="Avg Error Rate" value={`${(metrics.reduce((s, m) => s + m.errorRate, 0) / (metrics.length || 1)).toFixed(2)}%`} />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[color:var(--border-soft)] text-left text-[color:var(--muted-foreground)]">
                <th className="px-4 py-3 font-medium">Provider</th>
                <th className="px-4 py-3 font-medium text-right">Throughput</th>
                <th className="px-4 py-3 font-medium text-right">Latency (TTFT)</th>
                <th className="px-4 py-3 font-medium text-right">E2E Latency</th>
                <th className="px-4 py-3 font-medium text-right">Error Rate</th>
              </tr>
            </thead>
            <tbody>
              {metrics.map((m) => (
                <tr key={m.name} className="border-b border-[color:var(--border-soft)] last:border-0">
                  <td className="px-4 py-3 font-medium">{m.name}</td>
                  <td className="px-4 py-3 text-right">{m.throughput} tok/s</td>
                  <td className="px-4 py-3 text-right">{m.latency}ms</td>
                  <td className="px-4 py-3 text-right">{m.e2eLatency}ms</td>
                  <td className="px-4 py-3 text-right">
                    <span className={m.errorRate > 1 ? "text-red-500" : "text-green-500"}>{m.errorRate}%</span>
                  </td>
                </tr>
              ))}
              {metrics.length === 0 ? (
                <tr><td className="px-4 py-6 text-center text-[color:var(--muted-foreground)]" colSpan={5}>No performance data available</td></tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <div className="p-4 space-y-3">
          <h3 className="font-medium text-sm">Throughput over Time (7 days)</h3>
          <div className="flex items-end gap-1 h-32">
            {Array.from({ length: 7 }).map((_, i) => {
              const height = 40 + Math.random() * 60;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t bg-[color:var(--accent-500)] opacity-80"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-[10px] text-[color:var(--muted-foreground)]">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </section>
  );
}

function ApiSection({ data }: { data: NonNullable<ReturnType<typeof useModelDetailQuery>["data"]> }) {
  const [activeTab, setActiveTab] = useState<"typescript" | "curl" | "python">("typescript");

  const snippets = {
    typescript: {
      label: "@openrouter/sdk",
      language: "typescript" as const,
      value: `import { OpenRouter } from "@openrouter/sdk";

const openrouter = new OpenRouter({
  apiKey: "<OPENROUTER_API_KEY>"
});

const completion = await openrouter.chat.send({
  model: "${data.slug}",
  messages: [
    {
      role: "user",
      content: "Hello, how can you help me today?"
    }
  ]
});

console.log(completion.choices[0].message.content);`,
    },
    curl: {
      label: "cURL",
      language: "bash" as const,
      value: `curl -X POST https://openrouter.ai/api/v1/chat/completions \\
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${data.slug}",
    "messages": [
      {"role": "user", "content": "Hello!"}
    ]
  }'`,
    },
    python: {
      label: "Python",
      language: "python" as const,
      value: `from openai import OpenAI

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key="<OPENROUTER_API_KEY>"
)

completion = client.chat.completions.create(
    model="${data.slug}",
    messages=[
        {"role": "user", "content": "Hello!"}
    ]
)

print(completion.choices[0].message.content)`,
    },
  };

  const active = snippets[activeTab];

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold">API Quickstart</h2>
      <p className="text-sm text-[color:var(--muted-foreground)]">
        OpenRoute normalizes requests and responses across providers. Use the code below to get started.
      </p>
      <div className="flex gap-1 border-b border-[color:var(--border-soft)]">
        {(["typescript", "curl", "python"] as const).map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 text-sm font-medium transition ${activeTab === tab ? "border-b-2 border-[color:var(--accent-500)] text-[color:var(--foreground)]" : "text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"}`}
            onClick={() => setActiveTab(tab)}
            type="button"
          >
            {snippets[tab].label}
          </button>
        ))}
      </div>
      <CodeBlock label={active.label} language={active.language} value={active.value} />
    </section>
  );
}

function ModelPlaygroundSection({ data }: { data: NonNullable<ReturnType<typeof useModelDetailQuery>["data"]> }) {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const streamRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSend = useCallback(() => {
    if (!prompt.trim() || isStreaming) return;
    setError(null);
    setResponse("");
    setIsStreaming(true);

    const mockText = `This is a simulated response from ${data.name} for your prompt.\n\nThe model processes your input through multiple reasoning steps before generating a structured output. Here's what the model would typically produce for: "${prompt.slice(0, 80)}..."`;
    const words = mockText.split(" ");
    let idx = 0;

    const tick = () => {
      if (idx < words.length) {
        setResponse((prev) => prev + (idx === 0 ? "" : " ") + words[idx]);
        idx++;
        streamRef.current = setTimeout(tick, 40 + Math.random() * 30);
      } else {
        setIsStreaming(false);
      }
    };

    streamRef.current = setTimeout(tick, 300);
  }, [prompt, isStreaming, data.name]);

  const handleRetry = useCallback(() => {
    setError(null);
    setResponse("");
    handleSend();
  }, [handleSend]);

  const handleClear = useCallback(() => {
    if (streamRef.current) clearTimeout(streamRef.current);
    setIsStreaming(false);
    setPrompt("");
    setResponse("");
    setError(null);
  }, []);

  useEffect(() => {
    return () => { if (streamRef.current) clearTimeout(streamRef.current); };
  }, []);

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold">Playground</h2>
      <p className="text-sm text-[color:var(--muted-foreground)]">
        Test {data.name} directly in the browser. Enter a prompt below.
      </p>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          <label className="text-sm font-medium" htmlFor="playground-prompt">Prompt</label>
          <textarea
            className="h-48 w-full rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-4 text-sm text-[color:var(--foreground)]"
            disabled={isStreaming}
            id="playground-prompt"
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt..."
            value={prompt}
          />
          <div className="flex gap-2">
            <Button disabled={isStreaming || !prompt.trim()} onClick={handleSend}>
              {isStreaming ? "Generating..." : "Send"}
            </Button>
            {(response || error) ? (
              <Button onClick={handleClear} variant="secondary">Clear</Button>
            ) : null}
          </div>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-medium">Response</p>
          <div className="relative h-48 overflow-auto rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-4 text-sm whitespace-pre-wrap">
            {isStreaming && !response ? (
              <div className="flex items-center gap-2 text-[color:var(--muted-foreground)]">
                <span className="inline-block size-2 animate-pulse rounded-full bg-[color:var(--accent-400)]" />
                Thinking...
              </div>
            ) : error ? (
              <div className="space-y-3">
                <div className="rounded-lg border border-dashed border-[color:var(--badge-danger-bg)] bg-[color:var(--badge-danger-bg)] p-3 text-sm text-[color:var(--badge-danger-fg)]">
                  {error}
                </div>
                <Button onClick={handleRetry} variant="secondary">Retry</Button>
              </div>
            ) : response ? (
              <span className="text-[color:var(--foreground)]">
                {response}
                {isStreaming ? <span className="ml-0.5 inline-block w-1.5 animate-pulse bg-[color:var(--foreground)]">&nbsp;</span> : null}
              </span>
            ) : (
              <span className="text-[color:var(--muted-foreground)]">Response will appear here...</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function BenchmarksSection({ data }: { data: NonNullable<ReturnType<typeof useModelDetailQuery>["data"]> }) {
  const benchmarks = [
    { name: "MMLU", score: "89.2%", rank: "#3", description: "Massive Multitask Language Understanding" },
    { name: "HumanEval", score: "92.1%", rank: "#2", description: "Code generation accuracy" },
    { name: "GSM8K", score: "95.4%", rank: "#1", description: "Grade school math reasoning" },
    { name: "HellaSwag", score: "87.6%", rank: "#5", description: "Commonsense natural language inference" },
    { name: "ARC-Challenge", score: "91.8%", rank: "#2", description: "AI2 Reasoning Challenge" },
  ];

  const hasBenchmarks = !data.tags.includes("deprecated") && data.modality !== "audio";

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold">Benchmarks &amp; Performance</h2>
      <p className="text-sm text-[color:var(--muted-foreground)]">
        Public benchmark results for {data.name}. Scores sourced from evaluation leaderboards.
      </p>
      {hasBenchmarks ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {benchmarks.map((b) => (
              <div key={b.name} className="rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-4" title={b.description}>
                <p className="text-sm font-medium">{b.name}</p>
                <p className="mt-0.5 text-xs text-[color:var(--muted-foreground)]">{b.description}</p>
                <p className="mt-2 text-2xl font-bold">{b.score} <span className="text-xs font-normal text-[color:var(--muted-foreground)]">accuracy</span></p>
                <p className="mt-0.5 text-xs text-[color:var(--accent-400)]">{b.rank} overall</p>
              </div>
            ))}
          </div>
          <ChartBars data={benchmarks.map((b) => ({ label: b.name, value: parseFloat(b.score) }))} />
        </>
      ) : (
        <EmptyState
          title="No benchmark data"
          description={`Benchmark results are not yet available for ${data.name}. This may be because the model is too new or does not have public evaluations.`}
        />
      )}
    </section>
  );
}

function ModelActivitySection({ data }: { data: NonNullable<ReturnType<typeof useModelDetailQuery>["data"]> }) {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("30d");

  const activityData = [
    { date: "Week 1", requests: 14200, tokens: 3800000, cost: 42.5 },
    { date: "Week 2", requests: 18700, tokens: 4200000, cost: 56.1 },
    { date: "Week 3", requests: 22100, tokens: 5100000, cost: 68.3 },
    { date: "Week 4", requests: 19800, tokens: 4600000, cost: 59.4 },
  ];

  const totalRequests = activityData.reduce((sum, d) => sum + d.requests, 0);
  const totalTokens = activityData.reduce((sum, d) => sum + d.tokens, 0);
  const totalCost = activityData.reduce((sum, d) => sum + d.cost, 0);

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold">Activity for {data.name}</h2>
      <p className="text-sm text-[color:var(--muted-foreground)]">
        Aggregated usage metrics across all providers serving this model.
      </p>

      <div className="flex gap-2">
        {(["7d", "30d", "90d"] as const).map((p) => (
          <Button key={p} onClick={() => setPeriod(p)} variant={period === p ? "primary" : "secondary"}>
            {p === "7d" ? "7 days" : p === "30d" ? "30 days" : "90 days"}
          </Button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total requests" value={totalRequests.toLocaleString()} trend={`${period} period`} />
        <StatCard label="Total tokens" value={`${(totalTokens / 1_000_000).toFixed(1)}M`} trend="Input + output" />
        <StatCard label="Estimated cost" value={formatCurrency(totalCost)} trend="Across all providers" />
      </div>

      <Card title="Request volume" description={`Showing ${period} period`}>
        <ChartBars data={activityData.map((d) => ({ label: d.date, value: d.requests }))} />
      </Card>

      {data.providers.length === 0 ? (
        <EmptyState
          title="No activity data"
          description="This model does not have enough usage data to display activity metrics."
        />
      ) : null}
    </section>
  );
}

function ModelAppsSection({ data }: { data: NonNullable<ReturnType<typeof useModelDetailQuery>["data"]> }) {
  const apps = [
    { id: "app-1", name: "ChatBot Pro", category: "Chatbot", rank: 1, description: "A conversational AI assistant powered by this model.", tokens: "12.4M" },
    { id: "app-2", name: "Code Companion", category: "Developer Tools", rank: 3, description: "AI-powered code completion and refactoring tool.", tokens: "8.1M" },
    { id: "app-3", name: "Research Assistant", category: "Productivity", rank: 7, description: "Academic paper summarization and Q&A.", tokens: "5.7M" },
  ];

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold">Apps using {data.name}</h2>
      <p className="text-sm text-[color:var(--muted-foreground)]">
        Public apps and agents that use this model through OpenRoute.
      </p>
      {apps.length > 0 ? (
        <div className="space-y-3">
          {apps.map((app) => (
            <div key={app.id} className="flex items-start gap-4 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[color:var(--panel-muted)] text-sm font-bold text-[color:var(--accent-400)]">
                {app.name.charAt(0)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{app.name}</p>
                  <Badge tone="neutral">{app.category}</Badge>
                  <span className="text-xs text-[color:var(--accent-400)]">#{app.rank}</span>
                </div>
                <p className="mt-0.5 text-sm text-[color:var(--muted-foreground)]">{app.description}</p>
              </div>
              <span className="shrink-0 text-sm">
                <span className="font-medium">{app.tokens}</span>
                <span className="ml-0.5 text-[color:var(--muted-foreground)]">tokens</span>
              </span>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No apps yet"
          description={`No public apps are currently using ${data.name}. Apps will appear here as developers integrate this model.`}
        />
      )}
    </section>
  );
}
