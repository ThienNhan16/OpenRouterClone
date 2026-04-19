"use client";

import Link from "next/link";

import type { ModelCardDto } from "@openroute/types";
import { Badge } from "@openroute/ui";
import { formatDate } from "@openroute/utils";

import { useModelCompareStore } from "@/store/model-compare-store";

type ModelCardProps = {
  model: ModelCardDto;
};

function formatTokenPrice(price: number): string {
  const perMillion = price * 1_000_000;
  if (perMillion < 0.01) return "Free";
  if (perMillion < 1) return `$${perMillion.toFixed(2)}`;
  return `$${perMillion.toFixed(perMillion % 1 === 0 ? 0 : 2)}`;
}

export function ModelCard({ model }: ModelCardProps) {
  const selected = useModelCompareStore((state) => state.selected);
  const toggle = useModelCompareStore((state) => state.toggle);
  const isSelected = selected.includes(model.slug);

  const contextDisplay = model.contextLength >= 1_000_000
    ? `${(model.contextLength / 1_000_000).toFixed(0)}M`
    : model.contextLength >= 1_000
      ? `${(model.contextLength / 1_000).toFixed(0)}K`
      : String(model.contextLength);

  return (
    <div className="group relative rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background)] p-4 transition hover:border-[color:var(--border-strong)]">
      {/* Header row: name + tokens */}
      <div className="flex items-start justify-between gap-3">
        <Link className="min-w-0 flex-1" href={`/models/${model.slug}`}>
          <h3 className="text-base font-semibold leading-tight group-hover:text-[color:var(--accent-400)]">
            {model.lab}: {model.name}
          </h3>
        </Link>
        <div className="flex shrink-0 items-center gap-2">
          {model.weeklyTokens ? (
            <span className="text-xs text-[color:var(--muted-foreground)]">{model.weeklyTokens} tokens</span>
          ) : null}
          {formatTokenPrice(model.inputPrice) === "Free" ? <Badge tone="success">Free</Badge> : null}
          {model.isNew ? <Badge tone="success">New</Badge> : null}
          {model.tags.includes("deprecated") ? <Badge tone="warning">Deprecated</Badge> : null}
        </div>
      </div>

      {/* Tags */}
      {model.tags.length > 0 ? (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {model.tags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[color:var(--badge-neutral-bg)] px-2 py-0.5 text-[10px] font-medium text-[color:var(--badge-neutral-fg)]"
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}

      {/* Description */}
      <p className="mt-2.5 text-sm leading-relaxed text-[color:var(--muted-foreground)] line-clamp-3">
        {model.summary}
      </p>

      {/* Meta row */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[color:var(--muted-foreground)]">
        <span>
          by <Link className="text-[color:var(--accent-400)] hover:underline" href={`/models?search=${encodeURIComponent(model.lab)}`}>{model.lab.toLowerCase()}</Link>
        </span>
        <Badge tone="neutral">{model.modality}</Badge>
        {model.createdAt ? (
          <span>{formatDate(model.createdAt)}</span>
        ) : null}
        <span>{contextDisplay} context</span>
        <span>{formatTokenPrice(model.inputPrice)}/M input</span>
        <span>{formatTokenPrice(model.outputPrice)}/M output</span>
      </div>

      {/* Compare toggle */}
      <button
        className={`absolute right-3 bottom-3 rounded-md px-2 py-1 text-[10px] font-medium transition ${
          isSelected
            ? "bg-[color:var(--badge-danger-bg)] text-[color:var(--badge-danger-fg)]"
            : "bg-[color:var(--badge-neutral-bg)] text-[color:var(--badge-neutral-fg)] opacity-0 group-hover:opacity-100"
        }`}
        onClick={() => toggle(model.slug)}
        type="button"
      >
        {isSelected ? "Remove" : "Compare"}
      </button>
    </div>
  );
}
