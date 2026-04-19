"use client";

import { useState } from "react";

import type { ApiKeyDto, PresetDto, PrivacySettingsDto, RoutingPolicyDto } from "@openroute/types";
import { Badge, Button, Card, ChartBars, CodeBlock, ConfirmDialog, DataTable, SectionHeading, StatCard } from "@openroute/ui";
import { formatCurrency, formatDate, formatDateTime, formatNumber, formatPercent } from "@openroute/utils";

import { useApiKeysQuery, useRevokeApiKeyMutation } from "@/hooks/use-api-key-queries";
import { usePresetsQuery } from "@/hooks/use-preset-queries";
import { usePrivacySettingsQuery } from "@/hooks/use-privacy-queries";
import { useRoutingPolicyQuery } from "@/hooks/use-routing-queries";
import { useWorkspaceQuery } from "@/hooks/use-workspace-queries";
import { QueryState } from "@/components/query-state";
import { PresetManager, RoutingPolicyEditor } from "@/components/dashboard/governance-forms";
import { PlaygroundConsole } from "@/components/dashboard/playground-console";
import { CreateApiKeyCard, PrivacySettingsCard } from "@/components/dashboard/workspace-forms";
import { trackAnalyticsEvent } from "@/lib/analytics";

type WorkspacePageKey =
  | "overview"
  | "api-keys"
  | "credits"
  | "billing"
  | "usage"
  | "activity"
  | "logs"
  | "presets"
  | "routing"
  | "playground"
  | "models"
  | "providers"
  | "team"
  | "settings"
  | "privacy"
  | "observability"
  | "webhooks"
  | "guardrails"
  | "management-keys";

type WorkspaceScreenProps = {
  page: WorkspacePageKey;
};

const pageTitleMap: Record<WorkspacePageKey, { title: string; description: string }> = {
  overview: { title: "Workspace overview", description: "Monitor credits, requests, top models, and operational notices." },
  "api-keys": { title: "API keys", description: "Manage scoped keys, budgets, and rate limits." },
  credits: { title: "Credits", description: "Track wallet health and recent top-up activity." },
  billing: { title: "Billing", description: "Review transactions, invoice state, and payment history." },
  usage: { title: "Usage analytics", description: "Compare request volume, spend, latency, and error rate trends." },
  activity: { title: "Activity", description: "Usage, cost, and request volume metrics with export support." },
  logs: { title: "Request logs", description: "Inspect recent requests with metadata, trace hints, and redaction indicators." },
  presets: { title: "Presets", description: "Reusable prompt and routing bundles for personal or org workflows." },
  routing: { title: "Routing policy", description: "Control fallback, provider ordering, and privacy-safe execution lanes." },
  playground: { title: "Playground", description: "Test prompts with model and preset context before shipping changes." },
  models: { title: "Model catalog", description: "See which models your workspace relies on most." },
  providers: { title: "Provider controls", description: "Review provider preferences and privacy-compatible lanes." },
  team: { title: "Team", description: "Invite members, review roles, and keep governance visible." },
  settings: { title: "Settings", description: "Workspace environment defaults and operational preferences." },
  privacy: { title: "Privacy", description: "Prompt logging, retention, provider allow lists, and region controls." },
  observability: { title: "Observability", description: "Input & output logging, broadcast destinations, and trace configuration." },
  webhooks: { title: "Webhooks", description: "Observe downstream event destinations and delivery state." },
  guardrails: { title: "Guardrails", description: "Spending limits, model access policies, and data safety controls." },
  "management-keys": { title: "Management Keys", description: "Programmatic keys for workspace administration via the Management API." }
};

export function WorkspaceScreen({ page }: WorkspaceScreenProps) {
  // Mock: in production these would come from auth context
  const orgStatus = "active" as "none" | "pending-invite" | "active";
  const hasPermission = true;

  if (orgStatus === "none") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <h2 className="text-2xl font-bold">No Organization</h2>
        <p className="max-w-md text-[color:var(--muted-foreground)]">
          You are not part of any organization. Create one or ask a team admin to invite you.
        </p>
        <Button>Create Organization</Button>
      </div>
    );
  }

  if (orgStatus === "pending-invite") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <h2 className="text-2xl font-bold">Invitation Pending</h2>
        <p className="max-w-md text-[color:var(--muted-foreground)]">
          You have a pending invitation to join an organization. Check your email or accept it below.
        </p>
        <Button>Accept Invitation</Button>
      </div>
    );
  }

  if (!hasPermission) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <h2 className="text-2xl font-bold">Insufficient Permissions</h2>
        <p className="max-w-md text-[color:var(--muted-foreground)]">
          You do not have permission to access this page. Contact your workspace administrator.
        </p>
      </div>
    );
  }

  if (page === "api-keys") {
    return <ApiKeysPage />;
  }

  if (page === "privacy") {
    return <PrivacyPage />;
  }

  if (page === "presets") {
    return <PresetsPage />;
  }

  if (page === "routing") {
    return <RoutingPage />;
  }

  return <WorkspaceAggregatePage page={page} />;
}

function WorkspaceAggregatePage({ page }: { page: Exclude<WorkspacePageKey, "api-keys" | "privacy" | "presets" | "routing"> }) {
  const query = useWorkspaceQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? <WorkspaceContent page={page} workspace={query.data} /> : null}
    </QueryState>
  );
}

function ApiKeysPage() {
  const query = useApiKeysQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Dashboard"
            title={pageTitleMap["api-keys"].title}
            description={pageTitleMap["api-keys"].description}
          />
          <ApiKeysSection apiKeys={query.data} />
        </div>
      ) : null}
    </QueryState>
  );
}

function PrivacyPage() {
  const query = usePrivacySettingsQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Dashboard"
            title={pageTitleMap.privacy.title}
            description={pageTitleMap.privacy.description}
          />
          <PrivacySection privacy={query.data} />
        </div>
      ) : null}
    </QueryState>
  );
}

function PresetsPage() {
  const query = usePresetsQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Dashboard"
            title={pageTitleMap.presets.title}
            description={pageTitleMap.presets.description}
          />
          <PresetsSection presets={query.data} />
        </div>
      ) : null}
    </QueryState>
  );
}

function RoutingPage() {
  const query = useRoutingPolicyQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Dashboard"
            title={pageTitleMap.routing.title}
            description={pageTitleMap.routing.description}
          />
          <RoutingSection routingPolicy={query.data} />
        </div>
      ) : null}
    </QueryState>
  );
}

function WorkspaceContent({ page, workspace }: { page: WorkspacePageKey; workspace: Awaited<ReturnType<typeof useWorkspaceQuery>>["data"] }) {
  if (!workspace) {
    return null;
  }

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Dashboard" title={pageTitleMap[page].title} description={pageTitleMap[page].description} />
      {page === "overview" ? <OverviewSection workspace={workspace} /> : null}
      {page === "credits" ? <CreditsSection workspace={workspace} /> : null}
      {page === "billing" ? <BillingSection workspace={workspace} /> : null}
      {page === "usage" ? <UsageSection workspace={workspace} /> : null}
      {page === "activity" ? <ActivitySection workspace={workspace} /> : null}
      {page === "logs" ? <LogsSection workspace={workspace} /> : null}
      {page === "playground" ? <PlaygroundSection workspace={workspace} /> : null}
      {page === "models" ? <ModelsSection workspace={workspace} /> : null}
      {page === "providers" ? <ProvidersSection workspace={workspace} /> : null}
      {page === "team" ? <TeamSection workspace={workspace} /> : null}
      {page === "settings" ? <SettingsSection workspace={workspace} /> : null}
      {page === "observability" ? <ObservabilitySection /> : null}
      {page === "webhooks" ? <WebhooksSection workspace={workspace} /> : null}
      {page === "guardrails" ? <GuardrailsSection /> : null}
      {page === "management-keys" ? <ManagementKeysSection /> : null}
    </div>
  );
}

function OverviewSection({ workspace }: { workspace: NonNullable<Awaited<ReturnType<typeof useWorkspaceQuery>>["data"]> }) {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {workspace.overview.metrics.map((metric) => (
          <StatCard key={metric.label} label={metric.label} trend={metric.trend} value={metric.value} />
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
        <Card title="Top model usage" description="Top lanes by request volume in the current period.">
          <ChartBars data={workspace.overview.topModels.map((item) => ({ label: item.name, value: item.requests }))} />
        </Card>
        <Card title="Operational notices">
          <div className="grid gap-4">
            {workspace.overview.notices.map((notice) => (
              <div key={notice.id} className="rounded-[22px] bg-[color:var(--panel-muted)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold">{notice.title}</p>
                  <Badge tone="warning">{notice.category}</Badge>
                </div>
                <p className="mt-3 text-sm text-[color:var(--muted-foreground)]">{notice.summary}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <Card title="Recent requests">
        <DataTable
          columns={[
            { id: "request", header: "Request", render: (item) => item.requestId },
            { id: "model", header: "Model", render: (item) => item.modelSlug },
            { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "success" ? "success" : item.status === "partial" ? "warning" : "danger"}>{item.status}</Badge> },
            { id: "latency", header: "Latency", render: (item) => `${item.latencyMs} ms` },
            { id: "cost", header: "Cost", render: (item) => formatCurrency(item.costUsd) }
          ]}
          data={workspace.overview.recentLogs}
        />
      </Card>
    </>
  );
}

function ApiKeysSection({ apiKeys }: { apiKeys: ApiKeyDto[] }) {
  const revokeMutation = useRevokeApiKeyMutation();
  const [selectedKey, setSelectedKey] = useState<ApiKeyDto | null>(null);

  return (
    <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
      <CreateApiKeyCard />
      <Card title="Current keys" description="List, create, and revoke now travel through dedicated key endpoints.">
        <DataTable
          caption="Current workspace API keys"
          columns={[
            { id: "label", header: "Label", render: (item) => item.label },
            { id: "prefix", header: "Prefix", render: (item) => (
              <button
                className="font-mono text-xs hover:text-[color:var(--accent-400)] transition"
                onClick={() => { void navigator.clipboard.writeText(item.keyPrefix); }}
                title="Click to copy"
                type="button"
              >
                {item.keyPrefix} 📋
              </button>
            ) },
            { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "active" ? "success" : item.status === "revoked" ? "danger" : "warning"}>{item.status}</Badge> },
            { id: "limits", header: "Limits", render: (item) => `$${item.monthlyLimit}/mo • ${item.rpmLimit} rpm` },
            { id: "lastUsed", header: "Last used", render: (item) => (item.lastUsedAt ? formatDateTime(item.lastUsedAt) : "Never") },
            {
              id: "actions",
              header: "Actions",
              render: (item) =>
                item.status === "active" ? (
                  <Button disabled={revokeMutation.isPending} onClick={() => setSelectedKey(item)} variant="secondary">
                    {revokeMutation.isPending && revokeMutation.variables === item.id ? "Revoking..." : "Revoke"}
                  </Button>
                ) : (
                  <Badge>Archived</Badge>
                )
            }
          ]}
          data={apiKeys}
        />
        {revokeMutation.isSuccess ? <Badge className="mt-4" tone="success">Revocation completed through `PATCH /api/api-keys/:id/revoke`.</Badge> : null}
      </Card>
      <ConfirmDialog
        cancelLabel="Keep key active"
        confirmLabel="Revoke key"
        description="Revoking an API key cuts off any workload still using that credential. Make sure the replacement key is already distributed."
        isPending={Boolean(selectedKey && revokeMutation.isPending && revokeMutation.variables === selectedKey.id)}
        onCancel={() => setSelectedKey(null)}
        onConfirm={async () => {
          if (!selectedKey) {
            return;
          }

          const revokedKey = await revokeMutation.mutateAsync(selectedKey.id);
          trackAnalyticsEvent("api_key_revoked", {
            key_id: revokedKey.id,
            label: revokedKey.label
          });
          setSelectedKey(null);
        }}
        open={Boolean(selectedKey)}
        title={selectedKey ? `Revoke "${selectedKey.label}"?` : "Revoke API key?"}
      >
        <p className="text-[color:var(--muted-foreground)]">
          This action is guarded before calling <code>PATCH /api/api-keys/:id/revoke</code>.
        </p>
      </ConfirmDialog>
    </div>
  );
}

function CreditsSection({ workspace }: { workspace: NonNullable<Awaited<ReturnType<typeof useWorkspaceQuery>>["data"]> }) {
  const [paymentState, setPaymentState] = useState<"idle" | "pending" | "success" | "error">("idle");

  return (
    <>
      {paymentState === "pending" ? (
        <div className="rounded-lg border border-[color:var(--badge-warning-border)] bg-[color:var(--badge-warning-bg)] p-3 text-sm text-[color:var(--badge-warning-fg)]">
          Payment processing... Please wait.
        </div>
      ) : paymentState === "success" ? (
        <div className="rounded-lg border border-[color:var(--badge-success-border)] bg-[color:var(--badge-success-bg)] p-3 text-sm text-[color:var(--badge-success-fg)]">
          Credits added successfully! Your balance has been updated.
        </div>
      ) : paymentState === "error" ? (
        <div className="rounded-lg border border-[color:var(--badge-danger-border)] bg-[color:var(--badge-danger-bg)] p-3 text-sm text-[color:var(--badge-danger-fg)]">
          Payment failed. Please check your payment method and try again.
        </div>
      ) : null}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Available" value={formatCurrency(workspace.wallet.availableCredits)} trend="Ready to spend" />
        <StatCard label="Reserved" value={formatCurrency(workspace.wallet.reservedCredits)} trend="Committed to pending work" />
        <StatCard label="Monthly spend" value={formatCurrency(workspace.wallet.monthlySpend)} trend={`Next invoice ${formatDate(workspace.wallet.nextInvoiceDate)}`} />
      </div>

      {/* Top-up CTA */}
      <Card title="Add credits">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm text-[color:var(--muted-foreground)]">Top up your wallet to keep your workspace running without interruption.</p>
            <p className="text-xs text-[color:var(--muted-foreground)]">Accepted: Credit card, crypto, wire transfer (enterprise)</p>
          </div>
          <div className="flex gap-2">
            {[10, 50, 100].map((amount) => (
              <Button key={amount} onClick={() => { setPaymentState("pending"); setTimeout(() => setPaymentState("success"), 1500); }} variant="secondary">${amount}</Button>
            ))}
            <Button>Custom amount</Button>
          </div>
        </div>
      </Card>
      <Card title="Recent billing activity">
        <DataTable
          columns={[
            { id: "type", header: "Type", render: (item) => item.type },
            { id: "reference", header: "Reference", render: (item) => item.reference },
            { id: "amount", header: "Amount", render: (item) => formatCurrency(item.amount) },
            { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "paid" ? "success" : item.status === "pending" ? "warning" : "danger"}>{item.status}</Badge> }
          ]}
          data={workspace.billing}
        />
      </Card>
    </>
  );
}

function BillingSection({ workspace }: { workspace: NonNullable<Awaited<ReturnType<typeof useWorkspaceQuery>>["data"]> }) {
  return <CreditsSection workspace={workspace} />;
}

function UsageSection({ workspace }: { workspace: NonNullable<Awaited<ReturnType<typeof useWorkspaceQuery>>["data"]> }) {
  return (
    <>
      <div className="grid gap-5 xl:grid-cols-2">
        <Card title="Requests over time">
          <ChartBars data={workspace.usagePoints.map((point) => ({ label: point.date, value: point.requests }))} />
        </Card>
        <Card title="Cost over time">
          <ChartBars accentClassName="from-amber-500 to-orange-500" data={workspace.usagePoints.map((point) => ({ label: point.date, value: point.cost }))} />
        </Card>
      </div>
      <Card title="Breakdown">
        <DataTable
          columns={[
            { id: "dimension", header: "Dimension", render: (item) => item.dimension },
            { id: "requests", header: "Requests", render: (item) => item.requests.toLocaleString() },
            { id: "tokens", header: "Tokens", render: (item) => item.tokens.toLocaleString() },
            { id: "cost", header: "Cost", render: (item) => formatCurrency(item.cost) },
            { id: "error", header: "Error rate", render: (item) => formatPercent(item.errorRate) }
          ]}
          data={workspace.usageBreakdown}
        />
      </Card>
    </>
  );
}

function LogsSection({ workspace }: { workspace: NonNullable<Awaited<ReturnType<typeof useWorkspaceQuery>>["data"]> }) {
  const [selectedLog, setSelectedLog] = useState<(typeof workspace.logs)[number] | null>(null);
  const [activeTab, setActiveTab] = useState<"prompt" | "completion">("prompt");
  const loggingEnabled = workspace.privacy.promptLogging;

  return (
    <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
      <Card title="Recent logs">
        {!loggingEnabled ? (
          <div className="rounded-lg border border-dashed border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-6 text-center">
            <p className="font-semibold">Logging is disabled</p>
            <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">Enable prompt logging in Privacy settings to capture request content.</p>
          </div>
        ) : null}
        <DataTable
          columns={[
            { id: "request", header: "Request", render: (item) => (
              <button className="text-left text-[color:var(--accent-400)] hover:underline" onClick={() => { setSelectedLog(item); setActiveTab("prompt"); }} type="button">
                {item.requestId}
              </button>
            )},
            { id: "model", header: "Model", render: (item) => item.modelSlug },
            { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "success" ? "success" : item.status === "partial" ? "warning" : "danger"}>{item.status}</Badge> },
            { id: "created", header: "Created", render: (item) => formatDateTime(item.createdAt) }
          ]}
          data={workspace.logs}
        />
      </Card>

      {/* Log detail drawer */}
      <div className="grid gap-5">
        {selectedLog ? (
          <Card title={selectedLog.requestId} description={`Trace for ${selectedLog.modelSlug}`}>
            {/* Prompt / Completion tabs */}
            <div className="mb-4 flex gap-1 border-b border-[color:var(--border-soft)]">
              <button
                className={`px-4 py-2 text-sm font-medium transition ${activeTab === "prompt" ? "border-b-2 border-[color:var(--accent-500)] text-[color:var(--foreground)]" : "text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"}`}
                onClick={() => setActiveTab("prompt")}
                type="button"
              >
                Prompt
              </button>
              <button
                className={`px-4 py-2 text-sm font-medium transition ${activeTab === "completion" ? "border-b-2 border-[color:var(--accent-500)] text-[color:var(--foreground)]" : "text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"}`}
                onClick={() => setActiveTab("completion")}
                type="button"
              >
                Completion
              </button>
            </div>

            {activeTab === "prompt" ? (
              <div className="space-y-3">
                {selectedLog.redactionApplied ? (
                  <div className="rounded-lg border border-dashed border-[color:var(--badge-warning-bg)] bg-[color:var(--badge-warning-bg)] p-3 text-sm text-[color:var(--badge-warning-fg)]">
                    Content redacted — prompt data has been scrubbed per your privacy settings.
                  </div>
                ) : !loggingEnabled ? (
                  <div className="rounded-lg border border-dashed border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-4 text-center text-sm text-[color:var(--muted-foreground)]">
                    Prompt content unavailable — logging is disabled.
                  </div>
                ) : (
                  <CodeBlock label="Prompt" language="json" value={`{\n  "model": "${selectedLog.modelSlug}",\n  "messages": [\n    { "role": "user", "content": "Sample prompt content for ${selectedLog.requestId}" }\n  ]\n}`} />
                )}
              </div>
            ) : null}

            {activeTab === "completion" ? (
              <div className="space-y-3">
                {selectedLog.redactionApplied ? (
                  <div className="rounded-lg border border-dashed border-[color:var(--badge-warning-bg)] bg-[color:var(--badge-warning-bg)] p-3 text-sm text-[color:var(--badge-warning-fg)]">
                    Content redacted — completion data has been scrubbed per your privacy settings.
                  </div>
                ) : !loggingEnabled ? (
                  <div className="rounded-lg border border-dashed border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-4 text-center text-sm text-[color:var(--muted-foreground)]">
                    Completion content unavailable — logging is disabled.
                  </div>
                ) : (
                  <CodeBlock label="Completion" language="json" value={`{\n  "id": "${selectedLog.requestId}",\n  "choices": [\n    { "message": { "role": "assistant", "content": "Sample completion for ${selectedLog.modelSlug}" } }\n  ],\n  "usage": { "prompt_tokens": 42, "completion_tokens": 128 }\n}`} />
                )}
              </div>
            ) : null}

            {/* Trace info + metadata */}
            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3 rounded-xl bg-[color:var(--panel-muted)] p-4 text-sm sm:grid-cols-4">
                <div>
                  <p className="text-xs text-[color:var(--muted-foreground)]">Model</p>
                  <p className="font-medium">{selectedLog.modelSlug}</p>
                </div>
                <div>
                  <p className="text-xs text-[color:var(--muted-foreground)]">Provider</p>
                  <p className="font-medium">{selectedLog.providerSlug}</p>
                </div>
                <div>
                  <p className="text-xs text-[color:var(--muted-foreground)]">Input tokens</p>
                  <p className="font-medium">{selectedLog.inputTokens.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-[color:var(--muted-foreground)]">Output tokens</p>
                  <p className="font-medium">{selectedLog.outputTokens.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-[color:var(--muted-foreground)]">Cost</p>
                  <p className="font-medium">{formatCurrency(selectedLog.costUsd)}</p>
                </div>
                <div>
                  <p className="text-xs text-[color:var(--muted-foreground)]">Latency</p>
                  <p className="font-medium">{selectedLog.latencyMs} ms</p>
                </div>
                <div>
                  <p className="text-xs text-[color:var(--muted-foreground)]">Status</p>
                  <Badge tone={selectedLog.status === "success" ? "success" : selectedLog.status === "partial" ? "warning" : "danger"}>{selectedLog.status}</Badge>
                </div>
                <div>
                  <p className="text-xs text-[color:var(--muted-foreground)]">Redacted</p>
                  <p className="font-medium">{selectedLog.redactionApplied ? "Yes" : "No"}</p>
                </div>
              </div>
              <div className="grid gap-2 text-sm text-[color:var(--muted-foreground)]">
                {selectedLog.trace.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
          </Card>
        ) : (
          <div className="flex items-center justify-center rounded-xl border border-dashed border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-12 text-sm text-[color:var(--muted-foreground)]">
            Select a log entry to view details
          </div>
        )}
      </div>
    </div>
  );
}

function PresetsSection({ presets }: { presets: PresetDto[] }) {
  return <PresetManager presets={presets} />;
}

function RoutingSection({ routingPolicy }: { routingPolicy: RoutingPolicyDto }) {
  return <RoutingPolicyEditor routingPolicy={routingPolicy} />;
}

function PlaygroundSection({ workspace }: { workspace: NonNullable<Awaited<ReturnType<typeof useWorkspaceQuery>>["data"]> }) {
  return <PlaygroundConsole modelOptions={workspace.usageBreakdown.map((item) => item.dimension.toLowerCase().replace(/\s+/g, "-"))} presetOptions={workspace.presets.map((preset) => preset.name)} />;
}

function ModelsSection({ workspace }: { workspace: NonNullable<Awaited<ReturnType<typeof useWorkspaceQuery>>["data"]> }) {
  return (
    <Card title="Active model lanes">
      <ChartBars data={workspace.usageBreakdown.map((item) => ({ label: item.dimension, value: item.requests }))} />
    </Card>
  );
}

function ProvidersSection({ workspace }: { workspace: NonNullable<Awaited<ReturnType<typeof useWorkspaceQuery>>["data"]> }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card title="Allowed providers">
        <div className="flex flex-wrap gap-2">
          {workspace.privacy.allowedProviders.map((provider) => (
            <Badge key={provider} tone="success">
              {provider}
            </Badge>
          ))}
        </div>
      </Card>
      <Card title="Blocked regions">
        <div className="flex flex-wrap gap-2">
          {workspace.privacy.blockedRegions.map((region) => (
            <Badge key={region} tone="danger">
              {region}
            </Badge>
          ))}
        </div>
      </Card>
    </div>
  );
}

function TeamSection({ workspace }: { workspace: NonNullable<Awaited<ReturnType<typeof useWorkspaceQuery>>["data"]> }) {
  return (
    <>
      {/* Invite member */}
      <Card title="Invite a team member">
        <div className="flex items-end gap-3">
          <label className="flex-1 space-y-1">
            <span className="text-sm font-medium">Email address</span>
            <input
              className="h-11 w-full rounded-xl border border-[color:var(--border-strong)] bg-[color:var(--background-strong)] px-4 text-sm text-[color:var(--foreground)]"
              placeholder="colleague@example.com"
              type="email"
            />
          </label>
          <label className="w-40 space-y-1">
            <span className="text-sm font-medium">Role</span>
            <select className="h-11 w-full rounded-xl border border-[color:var(--border-strong)] bg-[color:var(--background-strong)] px-4 text-sm text-[color:var(--foreground)]">
              <option value="org_member">Member</option>
              <option value="org_admin">Admin</option>
              <option value="billing_admin">Billing Admin</option>
            </select>
          </label>
          <Button>Send invite</Button>
        </div>
      </Card>

      {/* Members table */}
      <Card title="Members">
        <DataTable
          columns={[
            { id: "name", header: "Name", render: (item) => item.name },
            { id: "email", header: "Email", render: (item) => item.email },
            { id: "role", header: "Role", render: (item) => item.role },
            { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "active" ? "success" : item.status === "invited" ? "warning" : "danger"}>{item.status}</Badge> },
            { id: "last", header: "Last active", render: (item) => formatDateTime(item.lastActive) }
          ]}
          data={workspace.team}
        />
      </Card>
    </>
  );
}

function SettingsSection({ workspace }: { workspace: NonNullable<Awaited<ReturnType<typeof useWorkspaceQuery>>["data"]> }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card title="Workspace defaults" description="Settings route is ready for environment and workspace preference APIs.">
        <div className="grid gap-3 text-sm text-[color:var(--muted-foreground)]">
          <p>Default routing policy: {workspace.routingPolicy.name}</p>
          <p>Retention mode: {workspace.privacy.retentionWindow}</p>
          <p>Webhook endpoints: {workspace.webhooks.length}</p>
        </div>
      </Card>
      <Card title="Bring Your Own Key (BYOK)" description="Use your own provider API keys for direct access and billing.">
        <div className="space-y-3">
          {[
            { provider: "OpenAI", placeholder: "sk-..." },
            { provider: "Anthropic", placeholder: "sk-ant-..." },
            { provider: "Google AI", placeholder: "AIza..." },
          ].map((entry) => (
            <label key={entry.provider} className="flex items-center gap-3">
              <span className="w-24 text-sm font-medium">{entry.provider}</span>
              <input
                className="h-10 flex-1 rounded-xl border border-[color:var(--border-strong)] bg-[color:var(--background-strong)] px-3 text-sm text-[color:var(--foreground)]"
                placeholder={entry.placeholder}
                type="password"
              />
            </label>
          ))}
          <Button variant="secondary">Save keys</Button>
        </div>
      </Card>
      <CodeBlock
        label="Integration note"
        language="ts"
        value={`// Domain endpoints now exist alongside the overview bundle\n// GET/POST /api/api-keys\n// PATCH /api/api-keys/:id/revoke\n// GET/PATCH /api/settings/privacy`}
      />
    </div>
  );
}

function PrivacySection({ privacy }: { privacy: PrivacySettingsDto }) {
  return <PrivacySettingsCard privacy={privacy} />;
}

function WebhooksSection({ workspace }: { workspace: NonNullable<Awaited<ReturnType<typeof useWorkspaceQuery>>["data"]> }) {
  return (
    <Card title="Webhook destinations">
      <DataTable
        columns={[
          { id: "label", header: "Label", render: (item) => item.label },
          { id: "url", header: "URL", render: (item) => item.url },
          { id: "events", header: "Events", render: (item) => `${item.eventCount} types` },
          { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "active" ? "success" : "warning"}>{item.status}</Badge> }
        ]}
        data={workspace.webhooks}
      />
    </Card>
  );
}

function ActivitySection({ workspace }: { workspace: NonNullable<Awaited<ReturnType<typeof useWorkspaceQuery>>["data"]> }) {
  const [period, setPeriod] = useState<"1h" | "1d" | "7d" | "30d" | "90d">("30d");
  const [groupBy, setGroupBy] = useState<"model" | "api-key" | "creator">("model");

  const totalSpend = workspace.usageBreakdown.reduce((sum, d) => sum + d.cost, 0);
  const totalTokens = workspace.usageBreakdown.reduce((sum, d) => sum + d.tokens, 0);
  const totalRequests = workspace.usageBreakdown.reduce((sum, d) => sum + d.requests, 0);

  return (
    <>
      {/* Period selector */}
      <div className="flex flex-wrap items-center gap-3">
        {(["1h", "1d", "7d", "30d", "90d"] as const).map((p) => (
          <Button key={p} onClick={() => setPeriod(p)} variant={period === p ? "primary" : "secondary"}>
            {p === "1h" ? "1 hour" : p === "1d" ? "1 day" : p === "7d" ? "7 days" : p === "30d" ? "30 days" : "90 days"}
          </Button>
        ))}
        <div className="ml-auto flex gap-2">
          <Button variant="secondary">Export CSV</Button>
          <Button variant="secondary">Export PDF</Button>
        </div>
      </div>

      {/* 3 primary metrics: Spend, Tokens, Requests */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Spend" value={formatCurrency(totalSpend)} trend={`${period} period`} />
        <StatCard label="Tokens" value={totalTokens.toLocaleString()} trend="Input + output" />
        <StatCard label="Requests" value={totalRequests.toLocaleString()} trend={`${period} period`} />
      </div>

      {/* Charts */}
      <div className="grid gap-5 xl:grid-cols-2">
        <Card title="Spend over time" description={`Showing ${period}`}>
          <ChartBars accentClassName="from-amber-500 to-orange-500" data={workspace.usagePoints.map((d) => ({ label: d.date, value: d.cost }))} />
        </Card>
        <Card title="Request volume" description={`Showing ${period}`}>
          <ChartBars data={workspace.usagePoints.map((d) => ({ label: d.date, value: d.requests }))} />
        </Card>
      </div>

      {/* Group-by breakdown */}
      <Card title="Breakdown">
        <div className="mb-4 flex gap-2">
          {(["model", "api-key", "creator"] as const).map((g) => (
            <Button key={g} onClick={() => setGroupBy(g)} variant={groupBy === g ? "primary" : "secondary"}>
              By {g === "api-key" ? "API Key" : g === "creator" ? "Creator" : "Model"}
            </Button>
          ))}
        </div>
        {workspace.usageBreakdown.length > 0 ? (
          <DataTable
            columns={[
              { id: "dimension", header: groupBy === "api-key" ? "API Key" : groupBy === "creator" ? "Creator" : "Model", render: (item) => item.dimension },
              { id: "requests", header: "Requests", render: (item) => item.requests.toLocaleString() },
              { id: "tokens", header: "Tokens", render: (item) => item.tokens.toLocaleString() },
              { id: "cost", header: "Cost", render: (item) => formatCurrency(item.cost) },
              { id: "error", header: "Error rate", render: (item) => formatPercent(item.errorRate) }
            ]}
            data={workspace.usageBreakdown}
          />
        ) : (
          <div className="rounded-xl border border-dashed border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-8 text-center text-[color:var(--muted-foreground)]">
            No activity data for this period.
          </div>
        )}
      </Card>
    </>
  );
}

function ObservabilitySection() {
  const [loggingEnabled, setLoggingEnabled] = useState(true);

  const destinations = [
    { id: "dest-1", label: "Datadog Production", url: "https://http-intake.logs.datadoghq.com/...", status: "active" as const, lastPing: "2 min ago" },
    { id: "dest-2", label: "Grafana Cloud", url: "https://logs-prod.grafana.net/loki/api/v1/push", status: "active" as const, lastPing: "5 min ago" },
    { id: "dest-3", label: "Internal ELK", url: "https://elk.internal.example.com:9200/_bulk", status: "paused" as const, lastPing: "3 hours ago" }
  ];

  return (
    <>
      {/* Input & Output Logging toggle */}
      <Card title="Prompt logging">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Input &amp; Output Logging</p>
            <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">
              When enabled, OpenRoute stores prompt and completion content for debugging. Disable for zero-data-retention.
            </p>
          </div>
          <Button onClick={() => setLoggingEnabled(!loggingEnabled)} variant={loggingEnabled ? "primary" : "secondary"}>
            {loggingEnabled ? "Enabled" : "Disabled"}
          </Button>
        </div>
        {!loggingEnabled ? (
          <div className="mt-4 rounded-lg border border-dashed border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-4 text-center text-sm text-[color:var(--muted-foreground)]">
            Logging is disabled. No prompt or completion content will be stored.
          </div>
        ) : null}
      </Card>

      {/* Broadcast destinations */}
      <Card title="Broadcast destinations" description="Forward logs and traces to external observability platforms.">
        <DataTable
          columns={[
            { id: "label", header: "Destination", render: (item) => item.label },
            { id: "url", header: "Endpoint", render: (item) => <span className="font-mono text-xs">{item.url}</span> },
            { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "active" ? "success" : "warning"}>{item.status}</Badge> },
            { id: "lastPing", header: "Last ping", render: (item) => item.lastPing },
            {
              id: "actions",
              header: "Actions",
              render: (item) => (
                <div className="flex gap-2">
                  <Button variant="secondary">Test</Button>
                  <Button variant="secondary">Edit</Button>
                  <Button variant="secondary">Delete</Button>
                </div>
              )
            }
          ]}
          data={destinations}
        />
        <div className="mt-4">
          <Button variant="secondary">+ Add destination</Button>
        </div>
      </Card>

      {/* Admin-only badge */}
      <div className="rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-4 text-sm text-[color:var(--muted-foreground)]">
        <Badge tone="warning">Admin only</Badge>
        <span className="ml-2">Observability settings are restricted to organization admins.</span>
      </div>

      {/* EU routing note */}
      <div className="rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-4 text-sm text-[color:var(--muted-foreground)]">
        <Badge tone="info">EU Routing</Badge>
        <span className="ml-2">When EU-only routing is enabled, broadcast destinations must also comply with EU data residency requirements. Non-compliant destinations will be paused automatically.</span>
      </div>
    </>
  );
}

function GuardrailsSection() {
  const [assignTab, setAssignTab] = useState<"keys" | "members">("keys");

  const guardrails = [
    { id: "gr-1", name: "Monthly spend cap", type: "spending", status: "active" as const, value: "$500/month" },
    { id: "gr-2", name: "Block GPT-4 Turbo", type: "model-access", status: "active" as const, value: "Denied" },
    { id: "gr-3", name: "PII redaction", type: "data-policy", status: "paused" as const, value: "Redact SSN, email" },
  ];

  const keyAssignments = [
    { id: "ka-1", keyLabel: "Production Worker", guardrail: "Monthly spend cap", status: "enforced" as const },
    { id: "ka-2", keyLabel: "Staging Key", guardrail: "Block GPT-4 Turbo", status: "enforced" as const },
  ];

  const memberAssignments = [
    { id: "ma-1", member: "alice@example.com", guardrail: "Monthly spend cap", status: "enforced" as const },
    { id: "ma-2", member: "bob@example.com", guardrail: "PII redaction", status: "pending" as const },
  ];

  return (
    <>
      <Card title="Active guardrails" description="Spending limits, model access policies, and data safety controls.">
        <DataTable
          columns={[
            { id: "name", header: "Name", render: (item) => <span className="font-medium">{item.name}</span> },
            { id: "type", header: "Type", render: (item) => <Badge tone="neutral">{item.type}</Badge> },
            { id: "value", header: "Value", render: (item) => item.value },
            { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "active" ? "success" : "warning"}>{item.status}</Badge> },
            {
              id: "actions",
              header: "",
              render: () => (
                <div className="flex gap-2">
                  <Button variant="secondary">Edit</Button>
                  <Button variant="secondary">Delete</Button>
                </div>
              ),
            },
          ]}
          data={guardrails}
        />
        <div className="mt-4">
          <Button variant="secondary">+ Add guardrail</Button>
        </div>
      </Card>

      {/* Assign tabs: Keys / Members */}
      <Card title="Guardrail assignments" description="Assign guardrails to specific API keys or team members.">
        <div className="mb-4 flex gap-1 border-b border-[color:var(--border-soft)]">
          <button
            className={`px-4 py-2 text-sm font-medium transition ${assignTab === "keys" ? "border-b-2 border-[color:var(--accent-500)] text-[color:var(--foreground)]" : "text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"}`}
            onClick={() => setAssignTab("keys")}
            type="button"
          >
            By API Key
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium transition ${assignTab === "members" ? "border-b-2 border-[color:var(--accent-500)] text-[color:var(--foreground)]" : "text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"}`}
            onClick={() => setAssignTab("members")}
            type="button"
          >
            By Member
          </button>
        </div>
        {assignTab === "keys" ? (
          <DataTable
            columns={[
              { id: "key", header: "API Key", render: (item) => <span className="font-medium">{item.keyLabel}</span> },
              { id: "guardrail", header: "Guardrail", render: (item) => item.guardrail },
              { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "enforced" ? "success" : "warning"}>{item.status}</Badge> },
              { id: "actions", header: "", render: () => <Button variant="secondary">Unassign</Button> },
            ]}
            data={keyAssignments}
          />
        ) : (
          <DataTable
            columns={[
              { id: "member", header: "Member", render: (item) => <span className="font-medium">{item.member}</span> },
              { id: "guardrail", header: "Guardrail", render: (item) => item.guardrail },
              { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "enforced" ? "success" : "warning"}>{item.status}</Badge> },
              { id: "actions", header: "", render: () => <Button variant="secondary">Unassign</Button> },
            ]}
            data={memberAssignments}
          />
        )}
      </Card>

      <div className="rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-4 text-sm text-[color:var(--muted-foreground)]">
        <Badge tone="warning">Admin only</Badge>
        <span className="ml-2">Guardrails can only be configured by organization admins.</span>
      </div>
    </>
  );
}

function ManagementKeysSection() {
  const keys = [
    { id: "mk-1", label: "CI/CD Deploy Key", prefix: "mgmt_sk_...a3f2", createdAt: "2024-11-01", lastUsed: "2 hours ago", status: "active" as const },
    { id: "mk-2", label: "Terraform Key", prefix: "mgmt_sk_...9c1b", createdAt: "2024-10-15", lastUsed: "5 days ago", status: "active" as const },
  ];

  return (
    <>
      <Card title="Management API keys" description="Programmatic keys for workspace administration via the Management API.">
        <DataTable
          columns={[
            { id: "label", header: "Label", render: (item) => <span className="font-medium">{item.label}</span> },
            { id: "prefix", header: "Key", render: (item) => <span className="font-mono text-xs">{item.prefix}</span> },
            { id: "createdAt", header: "Created", render: (item) => item.createdAt },
            { id: "lastUsed", header: "Last used", render: (item) => item.lastUsed },
            { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "active" ? "success" : "warning"}>{item.status}</Badge> },
            {
              id: "actions",
              header: "",
              render: () => (
                <div className="flex gap-2">
                  <Button variant="secondary">Revoke</Button>
                </div>
              ),
            },
          ]}
          data={keys}
        />
        <div className="mt-4">
          <Button variant="secondary">+ Create management key</Button>
        </div>
      </Card>

      {/* Rotation guidance */}
      <Card title="Key rotation guidance" description="Best practices for rotating management API keys.">
        <div className="space-y-3 text-sm text-[color:var(--muted-foreground)]">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-[color:var(--accent-400)]">1.</span>
            <p>Create a new management key with the same permissions before revoking the old one.</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-[color:var(--accent-400)]">2.</span>
            <p>Update all CI/CD pipelines and automation scripts with the new key.</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-[color:var(--accent-400)]">3.</span>
            <p>Verify the new key works in staging before revoking the old one.</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-[color:var(--accent-400)]">4.</span>
            <p>Revoke the old key only after confirming all systems use the new credential.</p>
          </div>
          <p className="mt-2">
            <span className="font-medium text-[color:var(--foreground)]">Recommended rotation:</span> Every 90 days or after any team member departure.
          </p>
        </div>
      </Card>

      <div className="rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-4 text-sm text-[color:var(--muted-foreground)]">
        <Badge tone="info">Management API</Badge>
        <span className="ml-2">These keys grant full workspace admin access. Handle with care. See <a className="text-[color:var(--accent-400)] hover:underline" href="/docs/management-api">Management API docs</a> for details.</span>
      </div>
    </>
  );
}
