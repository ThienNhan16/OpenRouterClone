"use client";

import type { AdminWorkspaceDto, Announcement, ContentSectionDto, FeatureFlagDto, ProviderAdminDto } from "@openroute/types";
import { Badge, Card, ChartBars, CodeBlock, DataTable, SectionHeading, StatCard } from "@openroute/ui";
import { formatCurrency, formatDateTime } from "@openroute/utils";

import { AnnouncementsEditor, ContentEditor, FeatureFlagsEditor, ProvidersEditor } from "@/components/admin-mutation-forms";
import { useAdminAnnouncementsQuery } from "@/hooks/use-admin-announcement-queries";
import { useAdminContentQuery } from "@/hooks/use-admin-content-queries";
import { useAdminFeatureFlagsQuery } from "@/hooks/use-admin-feature-flag-queries";
import { useAdminProvidersQuery } from "@/hooks/use-admin-provider-queries";
import { useAdminWorkspaceQuery } from "@/hooks/use-admin-workspace-query";
import { QueryState } from "@/components/query-state";

type AdminPageKey =
  | "overview"
  | "users"
  | "organizations"
  | "roles"
  | "providers"
  | "models"
  | "model-mappings"
  | "pricing"
  | "credits"
  | "payments"
  | "usage"
  | "requests"
  | "incidents"
  | "audit-logs"
  | "content"
  | "announcements"
  | "feature-flags"
  | "settings";

type AdminWorkspaceScreenProps = {
  page: AdminPageKey;
};

const titles: Record<AdminPageKey, { title: string; description: string }> = {
  overview: { title: "Admin overview", description: "Requests, revenue, provider health, model health, and incidents at a glance." },
  users: { title: "Users", description: "Support-safe search and status visibility across the customer base." },
  organizations: { title: "Organizations", description: "Plans, members, limits, credits, and policy posture." },
  roles: { title: "Roles", description: "Admin RBAC scope visibility for support, ops, finance, and super admins." },
  providers: { title: "Providers", description: "CRUD-facing provider state, regions, logging mode, and health." },
  models: { title: "Models", description: "Canonical model inventory, visibility, status, modality, and context." },
  "model-mappings": { title: "Model mappings", description: "Canonical model to provider endpoint mapping and rollout posture." },
  pricing: { title: "Pricing", description: "Input/output pricing, effective windows, and markup rules." },
  credits: { title: "Credits", description: "Wallet adjustments, refunds, and risk flags." },
  payments: { title: "Payments", description: "Payment records, failed top-ups, and financial status." },
  usage: { title: "Usage", description: "High-level provider and model distribution trends for operations." },
  requests: { title: "Requests", description: "Global request search with trace context for failed or degraded traffic." },
  incidents: { title: "Incidents", description: "Current and recent incident communication state." },
  "audit-logs": { title: "Audit logs", description: "Immutable-style view of important admin actions." },
  content: { title: "Content", description: "Landing and pricing content state for ops and editorial workflows." },
  announcements: { title: "Announcements", description: "Public-facing or internal release notes and operational updates." },
  "feature-flags": { title: "Feature flags", description: "Environment-specific rollouts and kill switches." },
  settings: { title: "Settings", description: "Console-wide environment and retention defaults." }
};

export function AdminWorkspaceScreen({ page }: AdminWorkspaceScreenProps) {
  if (page === "providers") {
    return <ProvidersPage />;
  }

  if (page === "feature-flags") {
    return <FeatureFlagsPage />;
  }

  if (page === "content") {
    return <ContentPage />;
  }

  if (page === "announcements") {
    return <AnnouncementsPage />;
  }

  return <AdminWorkspaceAggregatePage page={page} />;
}

function AdminWorkspaceAggregatePage({
  page
}: {
  page: Exclude<AdminPageKey, "providers" | "feature-flags" | "content" | "announcements">;
}) {
  const query = useAdminWorkspaceQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? <AdminWorkspaceContent page={page} workspace={query.data} /> : null}
    </QueryState>
  );
}

function ProvidersPage() {
  const query = useAdminProvidersQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <div className="space-y-6">
          <SectionHeading eyebrow="Internal Admin" title={titles.providers.title} description={titles.providers.description} />
          <ProvidersSection providers={query.data} />
        </div>
      ) : null}
    </QueryState>
  );
}

function FeatureFlagsPage() {
  const query = useAdminFeatureFlagsQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <div className="space-y-6">
          <SectionHeading eyebrow="Internal Admin" title={titles["feature-flags"].title} description={titles["feature-flags"].description} />
          <FeatureFlagsSection featureFlags={query.data} />
        </div>
      ) : null}
    </QueryState>
  );
}

function ContentPage() {
  const query = useAdminContentQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <div className="space-y-6">
          <SectionHeading eyebrow="Internal Admin" title={titles.content.title} description={titles.content.description} />
          <ContentSection content={query.data} />
        </div>
      ) : null}
    </QueryState>
  );
}

function AnnouncementsPage() {
  const query = useAdminAnnouncementsQuery();

  return (
    <QueryState error={query.error} isError={query.isError} isPending={query.isPending}>
      {query.data ? (
        <div className="space-y-6">
          <SectionHeading eyebrow="Internal Admin" title={titles.announcements.title} description={titles.announcements.description} />
          <AnnouncementsSection announcements={query.data} />
        </div>
      ) : null}
    </QueryState>
  );
}

function AdminWorkspaceContent({ page, workspace }: { page: AdminPageKey; workspace: AdminWorkspaceDto }) {
  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Internal Admin" title={titles[page].title} description={titles[page].description} />
      {page === "overview" ? <OverviewSection workspace={workspace} /> : null}
      {page === "users" ? <UsersSection workspace={workspace} /> : null}
      {page === "organizations" ? <OrganizationsSection workspace={workspace} /> : null}
      {page === "roles" ? <RolesSection workspace={workspace} /> : null}
      {page === "models" ? <ModelsSection workspace={workspace} /> : null}
      {page === "model-mappings" ? <MappingsSection workspace={workspace} /> : null}
      {page === "pricing" ? <PricingSection workspace={workspace} /> : null}
      {page === "credits" ? <CreditsSection workspace={workspace} /> : null}
      {page === "payments" ? <PaymentsSection workspace={workspace} /> : null}
      {page === "usage" ? <UsageSection workspace={workspace} /> : null}
      {page === "requests" ? <RequestsSection workspace={workspace} /> : null}
      {page === "incidents" ? <IncidentsSection workspace={workspace} /> : null}
      {page === "audit-logs" ? <AuditLogsSection workspace={workspace} /> : null}
      {page === "settings" ? <SettingsSection workspace={workspace} /> : null}
    </div>
  );
}

function OverviewSection({ workspace }: { workspace: AdminWorkspaceDto }) {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {workspace.overview.metrics.map((metric) => (
          <StatCard key={metric.label} label={metric.label} value={metric.value} trend={metric.trend} />
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <Card title="Top providers by request volume">
          <ChartBars data={workspace.overview.topProviders.map((provider) => ({ label: provider.name, value: provider.requests }))} />
        </Card>
        <Card title="Current incidents">
          <div className="grid gap-4">
            {workspace.overview.incidents.map((incident) => (
              <div key={incident.id} className="rounded-[22px] bg-[color:var(--panel-muted)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold">{incident.title}</p>
                  <Badge tone={incident.severity === "high" ? "danger" : incident.severity === "medium" ? "warning" : "info"}>{incident.severity}</Badge>
                </div>
                <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">{incident.affected.join(" • ")}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}

function UsersSection({ workspace }: { workspace: AdminWorkspaceDto }) {
  return (
    <Card title="User directory">
      <DataTable
        columns={[
          { id: "name", header: "Name", render: (item) => item.name },
          { id: "email", header: "Email", render: (item) => item.email },
          { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "active" ? "success" : item.status === "invited" ? "warning" : "danger"}>{item.status}</Badge> },
          { id: "credits", header: "Credits", render: (item) => formatCurrency(item.creditBalance) },
          { id: "activity", header: "Last activity", render: (item) => formatDateTime(item.lastActivity) }
        ]}
        data={workspace.users}
      />
    </Card>
  );
}

function OrganizationsSection({ workspace }: { workspace: AdminWorkspaceDto }) {
  return (
    <Card title="Organizations">
      <DataTable
        columns={[
          { id: "name", header: "Organization", render: (item) => item.name },
          { id: "plan", header: "Plan", render: (item) => item.plan },
          { id: "members", header: "Members", render: (item) => item.members },
          { id: "credits", header: "Credits", render: (item) => formatCurrency(item.credits) },
          { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "healthy" ? "success" : item.status === "review" ? "warning" : "danger"}>{item.status}</Badge> }
        ]}
        data={workspace.organizations}
      />
    </Card>
  );
}

function RolesSection({ workspace }: { workspace: AdminWorkspaceDto }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {workspace.roles.map((role) => (
        <Card key={role.id} title={role.role} description={role.description}>
          <div className="flex flex-wrap gap-2">
            {role.scopes.map((scope) => (
              <Badge key={scope} tone="info">
                {scope}
              </Badge>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}

function ProvidersSection({ providers }: { providers: ProviderAdminDto[] }) {
  return (
    <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
      <Card title="Providers">
        <DataTable
          columns={[
            { id: "name", header: "Provider", render: (item) => item.name },
            { id: "regions", header: "Regions", render: (item) => item.regions.join(", ") },
            { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "active" ? "success" : item.status === "degraded" ? "warning" : "danger"}>{item.status}</Badge> },
            { id: "health", header: "Health", render: (item) => `${item.healthScore}/100` },
            { id: "logging", header: "Logging", render: (item) => item.loggingMode }
          ]}
          data={providers}
        />
      </Card>
      <ProvidersEditor providers={providers} />
    </div>
  );
}

function ModelsSection({ workspace }: { workspace: AdminWorkspaceDto }) {
  return (
    <Card title="Canonical models">
      <DataTable
        columns={[
          { id: "name", header: "Model", render: (item) => item.name },
          { id: "visibility", header: "Visibility", render: (item) => item.visibility },
          { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "active" ? "success" : item.status === "deprecated" ? "warning" : "info"}>{item.status}</Badge> },
          { id: "modality", header: "Modality", render: (item) => item.modality },
          { id: "context", header: "Context", render: (item) => item.contextLength.toLocaleString() }
        ]}
        data={workspace.models}
      />
    </Card>
  );
}

function MappingsSection({ workspace }: { workspace: AdminWorkspaceDto }) {
  return (
    <Card title="Model mappings">
      <DataTable
        columns={[
          { id: "model", header: "Model", render: (item) => item.canonicalModel },
          { id: "endpoint", header: "Endpoint", render: (item) => item.providerEndpoint },
          { id: "priority", header: "Priority", render: (item) => item.priority },
          { id: "fallback", header: "Fallback", render: (item) => <Badge tone={item.fallbackEligible ? "success" : "warning"}>{item.fallbackEligible ? "Yes" : "No"}</Badge> },
          { id: "rollout", header: "Rollout", render: (item) => item.rollout }
        ]}
        data={workspace.modelMappings}
      />
    </Card>
  );
}

function PricingSection({ workspace }: { workspace: AdminWorkspaceDto }) {
  return (
    <Card title="Pricing rules">
      <DataTable
        columns={[
          { id: "model", header: "Model", render: (item) => item.model },
          { id: "provider", header: "Provider", render: (item) => item.provider },
          { id: "input", header: "Input", render: (item) => formatCurrency(item.inputPrice) },
          { id: "output", header: "Output", render: (item) => formatCurrency(item.outputPrice) },
          { id: "markup", header: "Markup", render: (item) => item.markupRule }
        ]}
        data={workspace.pricing}
      />
    </Card>
  );
}

function CreditsSection({ workspace }: { workspace: AdminWorkspaceDto }) {
  return (
    <Card title="Credit adjustments">
      <DataTable
        columns={[
          { id: "owner", header: "Owner", render: (item) => item.owner },
          { id: "amount", header: "Amount", render: (item) => formatCurrency(item.amount) },
          { id: "reason", header: "Reason", render: (item) => item.reason },
          { id: "risk", header: "Risk", render: (item) => item.riskFlag ?? "None" }
        ]}
        data={workspace.credits}
      />
    </Card>
  );
}

function PaymentsSection({ workspace }: { workspace: AdminWorkspaceDto }) {
  return (
    <Card title="Payment records">
      <DataTable
        columns={[
          { id: "owner", header: "Owner", render: (item) => item.owner },
          { id: "amount", header: "Amount", render: (item) => formatCurrency(item.amount) },
          { id: "method", header: "Method", render: (item) => item.method },
          { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "paid" ? "success" : item.status === "failed" ? "danger" : "warning"}>{item.status}</Badge> }
        ]}
        data={workspace.payments}
      />
    </Card>
  );
}

function UsageSection({ workspace }: { workspace: AdminWorkspaceDto }) {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <Card title="Provider traffic share">
        <ChartBars data={workspace.overview.topProviders.map((provider) => ({ label: provider.name, value: provider.requests }))} />
      </Card>
      <Card title="Model request share">
        <ChartBars accentClassName="from-cyan-500 to-sky-500" data={workspace.overview.topModels.map((model) => ({ label: model.name, value: model.requests }))} />
      </Card>
    </div>
  );
}

function RequestsSection({ workspace }: { workspace: AdminWorkspaceDto }) {
  return (
    <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
      <Card title="Request search">
        <DataTable
          columns={[
            { id: "request", header: "Request", render: (item) => item.requestId },
            { id: "model", header: "Model", render: (item) => item.modelSlug },
            { id: "provider", header: "Provider", render: (item) => item.providerSlug },
            { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "success" ? "success" : item.status === "partial" ? "warning" : "danger"}>{item.status}</Badge> },
            { id: "latency", header: "Latency", render: (item) => `${item.latencyMs} ms` }
          ]}
          data={workspace.requests}
        />
      </Card>
      <div className="grid gap-5">
        {workspace.requests.map((request) => (
          <Card key={request.id} title={request.requestId} description={`${request.modelSlug} via ${request.providerSlug}`}>
            <div className="grid gap-2 text-sm text-[color:var(--muted-foreground)]">
              {request.trace.map((item) => (
                <p key={item}>{item}</p>
              ))}
              <p className="font-semibold text-[color:var(--foreground)]">Redaction applied: {request.redactionApplied ? "Yes" : "No"}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function IncidentsSection({ workspace }: { workspace: AdminWorkspaceDto }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {workspace.incidents.map((incident) => (
        <Card key={incident.id} title={incident.title} description={incident.affected.join(" • ")}>
          <div className="flex gap-2">
            <Badge tone={incident.severity === "high" ? "danger" : incident.severity === "medium" ? "warning" : "info"}>{incident.severity}</Badge>
            <Badge tone="neutral">{incident.status}</Badge>
          </div>
        </Card>
      ))}
    </div>
  );
}

function AuditLogsSection({ workspace }: { workspace: AdminWorkspaceDto }) {
  return (
    <Card title="Audit trail">
      <DataTable
        columns={[
          { id: "actor", header: "Actor", render: (item) => item.actor },
          { id: "action", header: "Action", render: (item) => item.action },
          { id: "object", header: "Object", render: (item) => item.object },
          { id: "created", header: "Created", render: (item) => formatDateTime(item.createdAt) },
          { id: "outcome", header: "Outcome", render: (item) => <Badge tone={item.outcome === "success" ? "success" : "danger"}>{item.outcome}</Badge> }
        ]}
        data={workspace.auditLogs}
      />
    </Card>
  );
}

function ContentSection({ content }: { content: ContentSectionDto[] }) {
  return (
    <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
      <Card title="Content state">
        <DataTable
          columns={[
            { id: "surface", header: "Surface", render: (item) => item.surface },
            { id: "title", header: "Title", render: (item) => item.title },
            { id: "status", header: "Status", render: (item) => <Badge tone={item.status === "published" ? "success" : "warning"}>{item.status}</Badge> },
            { id: "updated", header: "Updated", render: (item) => formatDateTime(item.updatedAt) }
          ]}
          data={content}
        />
      </Card>
      <ContentEditor content={content} />
    </div>
  );
}

function AnnouncementsSection({ announcements }: { announcements: Announcement[] }) {
  return (
    <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
      <div className="grid gap-5">
        {announcements.map((announcement) => (
          <Card key={announcement.id} title={announcement.title} description={announcement.summary}>
            <div className="flex gap-2">
              <Badge tone="info">{announcement.category}</Badge>
              <Badge>{announcement.publishedAt.slice(0, 10)}</Badge>
            </div>
          </Card>
        ))}
      </div>
      <AnnouncementsEditor announcements={announcements} />
    </div>
  );
}

function FeatureFlagsSection({ featureFlags }: { featureFlags: FeatureFlagDto[] }) {
  return (
    <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
      <Card title="Feature flags">
        <DataTable
          columns={[
            { id: "key", header: "Key", render: (item) => item.key },
            { id: "env", header: "Environment", render: (item) => item.environment },
            { id: "state", header: "State", render: (item) => <Badge tone={item.state === "on" ? "success" : "warning"}>{item.state}</Badge> },
            { id: "rollout", header: "Rollout", render: (item) => item.rollout }
          ]}
          data={featureFlags}
        />
      </Card>
      <FeatureFlagsEditor featureFlags={featureFlags} />
    </div>
  );
}

function SettingsSection({ workspace }: { workspace: AdminWorkspaceDto }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card title="Platform settings">
        <div className="grid gap-3 text-sm text-[color:var(--muted-foreground)]">
          <p>Environment: {workspace.settings.environment}</p>
          <p>Audit retention: {workspace.settings.auditRetentionDays} days</p>
          <p>Support routing: {workspace.settings.supportRouting}</p>
          <p>Maintenance window: {workspace.settings.maintenanceWindow}</p>
        </div>
      </Card>
      <CodeBlock
        label="Integration note"
        language="ts"
        value={`// Dedicated admin mutations are now mocked behind MSW\n// GET/PATCH /api/admin/providers/:id\n// GET/PATCH /api/admin/feature-flags/:id\n// GET /api/admin/overview still acts as the aggregate query`}
      />
    </div>
  );
}
