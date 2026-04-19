"use client";

import { useCallback, useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import { EmptyState, Select } from "@openroute/ui";
import { createQueryString } from "@openroute/utils";

import { useModelsQuery } from "@/hooks/use-public-queries";
import { useModelCompareStore } from "@/store/model-compare-store";
import { ModelCard } from "@/components/models/model-card";
import { QueryState } from "@/components/query-state";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "popularity", label: "Most Popular" },
  { value: "weekly", label: "Top Weekly" },
  { value: "price:asc", label: "Pricing: Low to High" },
  { value: "price:desc", label: "Pricing: High to Low" },
  { value: "context_length:desc", label: "Context: High to Low" },
  { value: "latency:asc", label: "Latency: Low to High" }
];

const MODALITY_FILTERS = [
  { value: "text", label: "Text" },
  { value: "image", label: "Image" },
  { value: "audio", label: "Audio" },
  { value: "multimodal", label: "Multimodal" }
];

export function ModelsCatalogScreen() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const selected = useModelCompareStore((state) => state.selected);
  const clear = useModelCompareStore((state) => state.clear);

  const sortRaw = searchParams.get("sort") ?? "newest";
  const [sortBy, sortDir] = sortRaw.includes(":") ? sortRaw.split(":") : [sortRaw, "desc"];

  const params = {
    page: Number(searchParams.get("page") ?? "1"),
    page_size: 10,
    search: searchParams.get("search") ?? "",
    modality: searchParams.get("modality") ?? "",
    sort_by: sortBy as "name" | "price" | "context_length" | "newest" | "popularity" | "weekly" | "throughput" | "latency",
    sort_order: (sortDir as "asc" | "desc") ?? "desc"
  };

  const query = useModelsQuery(params);

  const updateParam = (key: string, value: string | null) => {
    router.push(`/models?${createQueryString(searchParams, key, value)}`);
  };

  // Debounced search — 300ms delay
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const debouncedSearch = useCallback(
    (value: string) => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        updateParam("search", value || null);
      }, 300);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [searchParams],
  );

  const activeModality = searchParams.get("modality") ?? "";

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Models</h1>
        {selected.length > 0 ? (
          <Link
            className="rounded-full bg-[color:var(--accent-600)] px-4 py-2 text-sm font-semibold text-white"
            href="/dashboard/playground"
          >
            Compare
          </Link>
        ) : null}
      </div>

      <div className="flex gap-6">
        {/* Sidebar filters */}
        <aside className="hidden w-56 shrink-0 space-y-6 lg:block">
          {/* Search */}
          <div className="space-y-2">
            <input
              className="w-full rounded-lg border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] px-3 py-2 text-sm text-[color:var(--foreground)] placeholder:text-[color:var(--muted-foreground)] focus:outline-none focus:ring-1 focus:ring-[color:var(--accent-500)]"
              defaultValue={params.search}
              onChange={(event) => debouncedSearch(event.target.value)}
              placeholder="Search models..."
              type="search"
            />
          </div>

          {/* Input Modalities */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--muted-foreground)]">Input Modalities</p>
            <div className="flex flex-wrap gap-1.5">
              <button
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  !activeModality
                    ? "bg-[color:var(--accent-500)] text-white"
                    : "bg-[color:var(--badge-neutral-bg)] text-[color:var(--badge-neutral-fg)] hover:bg-[color:var(--accent-200)]"
                }`}
                onClick={() => updateParam("modality", null)}
                type="button"
              >
                All
              </button>
              {MODALITY_FILTERS.map((mod) => (
                <button
                  key={mod.value}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    activeModality === mod.value
                      ? "bg-[color:var(--accent-500)] text-white"
                      : "bg-[color:var(--badge-neutral-bg)] text-[color:var(--badge-neutral-fg)] hover:bg-[color:var(--accent-200)]"
                  }`}
                  onClick={() => updateParam("modality", mod.value)}
                  type="button"
                >
                  {mod.label}
                </button>
              ))}
            </div>
          </div>

          {/* Context Length */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--muted-foreground)]">Context Length</p>
            <div className="space-y-1 text-sm text-[color:var(--muted-foreground)]">
              <p>Up to 1M+ tokens</p>
            </div>
          </div>

          {/* Prompt Pricing */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--muted-foreground)]">Prompt Pricing</p>
            <div className="space-y-1 text-sm text-[color:var(--muted-foreground)]">
              <p>Free to $25/M tokens</p>
            </div>
          </div>

          {/* Zero Data Retention */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--muted-foreground)]">Zero Data Retention</p>
            <div className="space-y-1 text-sm text-[color:var(--muted-foreground)]">
              <p>Available on select providers</p>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="min-w-0 flex-1 space-y-4">
          {/* Sort bar */}
          <div className="flex items-center justify-between gap-3">
            {/* Mobile search */}
            <input
              className="w-full rounded-lg border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] px-3 py-2 text-sm text-[color:var(--foreground)] placeholder:text-[color:var(--muted-foreground)] focus:outline-none focus:ring-1 focus:ring-[color:var(--accent-500)] lg:hidden"
              defaultValue={params.search}
              onChange={(event) => debouncedSearch(event.target.value)}
              placeholder="Search models..."
              type="search"
            />
            <div className="flex items-center gap-2">
              <Select
                className="text-sm"
                defaultValue={sortRaw}
                onChange={(event) => updateParam("sort", event.target.value)}
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </Select>
            </div>
          </div>

          <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
            {query.data ? (
              <>
                {query.data.items.length ? (
                  <div className="space-y-3">
                    {query.data.items.map((model) => (
                      <ModelCard key={model.id} model={model} />
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    title="No models match this filter"
                    description="Try changing modality or clearing the search query to broaden the result set."
                  />
                )}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] px-4 py-3 text-sm">
                  <p className="text-[color:var(--muted-foreground)]">
                    Page {query.data.page} of {query.data.totalPages} &bull; {query.data.totalItems} models
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      className="rounded-lg border border-[color:var(--border-soft)] px-3 py-1.5 text-sm disabled:opacity-40"
                      disabled={query.data.page <= 1}
                      onClick={() => updateParam("page", String(query.data.page - 1))}
                      type="button"
                    >
                      Previous
                    </button>
                    <button
                      className="rounded-lg border border-[color:var(--border-soft)] px-3 py-1.5 text-sm disabled:opacity-40"
                      disabled={query.data.page >= query.data.totalPages}
                      onClick={() => updateParam("page", String(query.data.page + 1))}
                      type="button"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </>
            ) : null}
          </QueryState>
        </div>
      </div>

      {/* Compare tray */}
      {selected.length ? (
        <div className="sticky bottom-4 rounded-xl border border-[color:var(--border-strong)] bg-[color:var(--panel)] px-5 py-4 shadow-2xl backdrop-blur-lg">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--accent-400)]">Compare tray</p>
              <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">{selected.join(" · ")}</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="rounded-lg border border-[color:var(--border-soft)] px-3 py-1.5 text-sm" onClick={clear} type="button">
                Clear
              </button>
              <Link className="rounded-lg bg-[color:var(--accent-600)] px-4 py-1.5 text-sm font-semibold text-white" href="/dashboard/playground">
                Test in playground
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
