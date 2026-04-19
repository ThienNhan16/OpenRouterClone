"use client";

import Link from "next/link";
import { useState } from "react";

import { Badge, Button, Card, SectionHeading } from "@openroute/ui";

import { useModelDetailQuery, useModelsQuery } from "@/hooks/use-public-queries";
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

function ModelSlot({ slug, onRemove }: { slug: string; onRemove: () => void }) {
  const query = useModelDetailQuery(slug);

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <div className="min-w-[200px] flex-1 space-y-3 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate font-semibold">{query.data.name}</p>
              <p className="text-xs text-[color:var(--muted-foreground)]">{query.data.lab}</p>
            </div>
            <button
              className="shrink-0 rounded-md p-1 text-sm text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"
              onClick={onRemove}
              type="button"
            >
              ✕
            </button>
          </div>
        </div>
      ) : null}
    </QueryState>
  );
}

function ComparisonMatrix({ slugs }: { slugs: string[] }) {
  const q0 = useModelDetailQuery(slugs[0] ?? "");
  const q1 = useModelDetailQuery(slugs[1] ?? "");
  const q2 = useModelDetailQuery(slugs[2] ?? "");
  const queries = [q0, q1, q2].slice(0, slugs.length);
  const allLoaded = queries.every((q) => q.data);
  const models = queries.map((q) => q.data).filter(Boolean);

  if (!allLoaded || models.length < 2) {
    return null;
  }

  const rows: { label: string; values: string[] }[] = [
    { label: "Provider", values: models.map((m) => m!.lab) },
    { label: "Modality", values: models.map((m) => m!.modality) },
    { label: "Context Length", values: models.map((m) => formatContext(m!.contextLength)) },
    { label: "Input Price", values: models.map((m) => `${formatTokenPrice(m!.inputPrice)}/M`) },
    { label: "Output Price", values: models.map((m) => `${formatTokenPrice(m!.outputPrice)}/M`) },
    { label: "Latency Tier", values: models.map((m) => m!.latencyTier) },
    { label: "Providers", values: models.map((m) => String(m!.providers.length)) },
    { label: "ZDR Available", values: models.map((m) => m!.providers.some((p) => p.supportsZdr) ? "Yes" : "No") },
    { label: "Tags", values: models.map((m) => m!.tags.join(", ") || "—") }
  ];

  return (
    <Card>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[color:var(--border-soft)]">
              <th className="py-3 pr-4 text-left font-semibold text-[color:var(--muted-foreground)]">Metric</th>
              {models.map((m) => (
                <th key={m!.slug} className="px-4 py-3 text-center font-semibold">{m!.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-[color:var(--border-soft)]">
                <td className="py-3 pr-4 font-medium">{row.label}</td>
                {row.values.map((value, i) => (
                  <td key={i} className="px-4 py-3 text-center text-[color:var(--muted-foreground)]">{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export function CompareScreen() {
  const { selected, toggle, clear } = useModelCompareStore();
  const [search, setSearch] = useState("");
  const [showPicker, setShowPicker] = useState(false);

  const modelsQuery = useModelsQuery({ page: 1, page_size: 50, search: search || undefined });

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Compare"
        title="AI Model Comparison"
        description="Compare models by benchmarks, price, context length, and other features."
      />

      {/* Selected model slots */}
      <div className="flex flex-wrap items-stretch gap-3">
        {selected.map((slug) => (
          <ModelSlot key={slug} slug={slug} onRemove={() => toggle(slug)} />
        ))}
        {selected.length < 3 ? (
          <button
            className="flex min-w-[200px] flex-1 items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-4 text-sm text-[color:var(--muted-foreground)] transition hover:border-[color:var(--accent-500)]"
            onClick={() => setShowPicker(true)}
            type="button"
          >
            + Add model
          </button>
        ) : null}
        {selected.length > 0 ? (
          <Button onClick={clear} variant="secondary">Clear all</Button>
        ) : null}
      </div>

      {/* Model picker */}
      {showPicker ? (
        <Card title="Select a model">
          <input
            className="w-full rounded-lg border border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] px-3 py-2 text-sm outline-none"
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search models..."
            type="text"
            value={search}
          />
          <div className="mt-3 max-h-64 overflow-y-auto">
            {modelsQuery.data?.items.map((model) => (
              <button
                key={model.slug}
                className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition hover:bg-[color:var(--panel-muted)]"
                disabled={selected.includes(model.slug)}
                onClick={() => {
                  toggle(model.slug);
                  setShowPicker(false);
                  setSearch("");
                }}
                type="button"
              >
                <span className="font-medium">{model.lab}: {model.name}</span>
                <span className="text-xs text-[color:var(--muted-foreground)]">
                  {formatTokenPrice(model.inputPrice)}/M
                </span>
                {selected.includes(model.slug) ? <Badge tone="success">Selected</Badge> : null}
              </button>
            ))}
          </div>
          <Button className="mt-3" onClick={() => { setShowPicker(false); setSearch(""); }} variant="secondary">
            Close
          </Button>
        </Card>
      ) : null}

      {/* Comparison matrix */}
      {selected.length >= 2 ? (
        <ComparisonMatrix slugs={selected} />
      ) : (
        <div className="rounded-xl border border-dashed border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-12 text-center">
          <p className="text-lg font-semibold text-[color:var(--muted-foreground)]">Select at least 2 models to compare</p>
          <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
            Add models from the catalog or model detail pages.
          </p>
        </div>
      )}
    </div>
  );
}
