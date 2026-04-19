"use client";

import { useEffect, useState } from "react";

import type { Announcement, ContentSectionDto, FeatureFlagDto, ProviderAdminDto } from "@openroute/types";
import { Badge, Button, Card, ConfirmDialog, Input, Select } from "@openroute/ui";

import { useCreateAdminAnnouncementMutation, useUpdateAdminAnnouncementMutation } from "@/hooks/use-admin-announcement-queries";
import { useUpdateAdminContentMutation } from "@/hooks/use-admin-content-queries";
import { useUpdateAdminFeatureFlagMutation } from "@/hooks/use-admin-feature-flag-queries";
import { useUpdateAdminProviderMutation } from "@/hooks/use-admin-provider-queries";
import { trackAnalyticsEvent } from "@/lib/analytics";

function getMutationMessage(error: unknown) {
  if (typeof error === "object" && error && "message" in error && typeof error.message === "string") {
    return error.message;
  }

  return "The request could not be completed. Please retry once the service is healthy.";
}

type ProviderControlsProps = {
  providers: ProviderAdminDto[];
};

type FeatureFlagControlsProps = {
  featureFlags: FeatureFlagDto[];
};

export function ProvidersEditor({ providers }: ProviderControlsProps) {
  const updateMutation = useUpdateAdminProviderMutation();

  return (
    <div className="grid gap-4">
      {providers.map((provider) => (
        <ProviderEditorCard key={provider.id} provider={provider} updateMutation={updateMutation} />
      ))}
      {updateMutation.isError ? <Badge tone="danger">{getMutationMessage(updateMutation.error)}</Badge> : null}
    </div>
  );
}

function ProviderEditorCard({
  provider,
  updateMutation
}: {
  provider: ProviderAdminDto;
  updateMutation: ReturnType<typeof useUpdateAdminProviderMutation>;
}) {
  const [status, setStatus] = useState(provider.status);
  const [loggingMode, setLoggingMode] = useState(provider.loggingMode);
  const [supportsZdr, setSupportsZdr] = useState(provider.supportsZdr);
  const [healthScore, setHealthScore] = useState(String(provider.healthScore));
  const [regions, setRegions] = useState(provider.regions.join(", "));
  const [lastSavedId, setLastSavedId] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    setStatus(provider.status);
    setLoggingMode(provider.loggingMode);
    setSupportsZdr(provider.supportsZdr);
    setHealthScore(String(provider.healthScore));
    setRegions(provider.regions.join(", "));
  }, [provider]);

  async function saveProvider() {
    const nextProvider = await updateMutation.mutateAsync({
      id: provider.id,
      input: {
        status,
        loggingMode,
        supportsZdr,
        healthScore: Number(healthScore),
        regions: regions.split(",").map((region) => region.trim()).filter(Boolean)
      }
    });

    trackAnalyticsEvent("admin_provider_saved", {
      provider_id: nextProvider.id,
      status: nextProvider.status,
      zdr: nextProvider.supportsZdr
    });

    setLastSavedId(provider.id);
    setConfirmOpen(false);
  }

  return (
    <Card title={provider.name} description={`${provider.slug} • ${provider.regions.join(", ")}`}>
      <div className="grid gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm">
            <span>Status</span>
            <Select onChange={(event) => setStatus(event.target.value as ProviderAdminDto["status"])} value={status}>
              <option value="active">Active</option>
              <option value="degraded">Degraded</option>
              <option value="down">Down</option>
            </Select>
          </label>
          <label className="grid gap-2 text-sm">
            <span>Logging mode</span>
            <Select onChange={(event) => setLoggingMode(event.target.value)} value={loggingMode}>
              <option value="metadata-only">Metadata only</option>
              <option value="standard">Standard</option>
              <option value="disabled">Disabled</option>
            </Select>
          </label>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm">
            <span>Health score</span>
            <Input max={100} min={0} onChange={(event) => setHealthScore(event.target.value)} type="number" value={healthScore} />
          </label>
          <label className="flex items-center gap-3 rounded-[20px] bg-[color:var(--panel-muted)] px-4 py-3 text-sm">
            <input checked={supportsZdr} onChange={(event) => setSupportsZdr(event.target.checked)} type="checkbox" />
            Supports ZDR lanes
          </label>
        </div>
        <label className="grid gap-2 text-sm">
          <span>Regions</span>
          <Input onChange={(event) => setRegions(event.target.value)} value={regions} />
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            disabled={updateMutation.isPending}
            onClick={async () => {
              if (status === "down") {
                setConfirmOpen(true);
                return;
              }

              await saveProvider();
            }}
          >
            {updateMutation.isPending && updateMutation.variables?.id === provider.id ? "Saving..." : "Save provider"}
          </Button>
          {lastSavedId === provider.id && updateMutation.isSuccess ? <Badge tone="success">Saved via `PATCH /api/admin/providers/:id`.</Badge> : null}
        </div>
        <ConfirmDialog
          cancelLabel="Keep provider online"
          confirmLabel="Mark provider down"
          description="Marking a provider as down can redirect production traffic and change operator expectations across the console."
          isPending={updateMutation.isPending && updateMutation.variables?.id === provider.id}
          onCancel={() => setConfirmOpen(false)}
          onConfirm={saveProvider}
          open={confirmOpen}
          title={`Mark ${provider.name} as down?`}
        >
          <p className="text-[color:var(--muted-foreground)]">
            This save will update <code>PATCH /api/admin/providers/:id</code> with a disruptive health state.
          </p>
        </ConfirmDialog>
      </div>
    </Card>
  );
}

export function FeatureFlagsEditor({ featureFlags }: FeatureFlagControlsProps) {
  const updateMutation = useUpdateAdminFeatureFlagMutation();

  return (
    <div className="grid gap-4">
      {featureFlags.map((featureFlag) => (
        <FeatureFlagEditorCard key={featureFlag.id} featureFlag={featureFlag} updateMutation={updateMutation} />
      ))}
      {updateMutation.isError ? <Badge tone="danger">{getMutationMessage(updateMutation.error)}</Badge> : null}
    </div>
  );
}

function FeatureFlagEditorCard({
  featureFlag,
  updateMutation
}: {
  featureFlag: FeatureFlagDto;
  updateMutation: ReturnType<typeof useUpdateAdminFeatureFlagMutation>;
}) {
  const [state, setState] = useState(featureFlag.state);
  const [rollout, setRollout] = useState(featureFlag.rollout);
  const [lastSavedId, setLastSavedId] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    setState(featureFlag.state);
    setRollout(featureFlag.rollout);
  }, [featureFlag]);

  async function saveFeatureFlag() {
    const nextFlag = await updateMutation.mutateAsync({
      id: featureFlag.id,
      input: {
        state,
        rollout
      }
    });

    trackAnalyticsEvent("admin_feature_flag_saved", {
      feature_flag_id: nextFlag.id,
      state: nextFlag.state,
      environment: nextFlag.environment
    });

    setLastSavedId(featureFlag.id);
    setConfirmOpen(false);
  }

  return (
    <Card title={featureFlag.key} description={featureFlag.environment}>
      <div className="grid gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm">
            <span>State</span>
            <Select onChange={(event) => setState(event.target.value as FeatureFlagDto["state"])} value={state}>
              <option value="on">On</option>
              <option value="off">Off</option>
            </Select>
          </label>
          <label className="grid gap-2 text-sm">
            <span>Rollout</span>
            <Input onChange={(event) => setRollout(event.target.value)} value={rollout} />
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            disabled={updateMutation.isPending}
            onClick={async () => {
              if (state === "off") {
                setConfirmOpen(true);
                return;
              }

              await saveFeatureFlag();
            }}
          >
            {updateMutation.isPending && updateMutation.variables?.id === featureFlag.id ? "Saving..." : "Save flag"}
          </Button>
          {lastSavedId === featureFlag.id && updateMutation.isSuccess ? (
            <Badge tone="success">Saved via `PATCH /api/admin/feature-flags/:id`.</Badge>
          ) : null}
        </div>
        <ConfirmDialog
          cancelLabel="Keep flag live"
          confirmLabel="Turn flag off"
          description="Turning this flag off can disable an active rollout and should be confirmed before the mutation is sent."
          isPending={updateMutation.isPending && updateMutation.variables?.id === featureFlag.id}
          onCancel={() => setConfirmOpen(false)}
          onConfirm={saveFeatureFlag}
          open={confirmOpen}
          title={`Turn off ${featureFlag.key}?`}
        >
          <p className="text-[color:var(--muted-foreground)]">
            This confirmation protects the <code>PATCH /api/admin/feature-flags/:id</code> kill switch path.
          </p>
        </ConfirmDialog>
      </div>
    </Card>
  );
}

/* ─── Content Editor ─── */

type ContentControlsProps = {
  content: ContentSectionDto[];
};

export function ContentEditor({ content }: ContentControlsProps) {
  const updateMutation = useUpdateAdminContentMutation();

  return (
    <div className="grid gap-4">
      {content.map((section) => (
        <ContentEditorCard key={section.id} section={section} updateMutation={updateMutation} />
      ))}
      {updateMutation.isError ? <Badge tone="danger">{getMutationMessage(updateMutation.error)}</Badge> : null}
    </div>
  );
}

function ContentEditorCard({
  section,
  updateMutation
}: {
  section: ContentSectionDto;
  updateMutation: ReturnType<typeof useUpdateAdminContentMutation>;
}) {
  const [title, setTitle] = useState(section.title);
  const [body, setBody] = useState(section.body);
  const [seoTitle, setSeoTitle] = useState(section.seoTitle);
  const [seoDescription, setSeoDescription] = useState(section.seoDescription);
  const [status, setStatus] = useState(section.status);
  const [lastSavedId, setLastSavedId] = useState<string | null>(null);

  useEffect(() => {
    setTitle(section.title);
    setBody(section.body);
    setSeoTitle(section.seoTitle);
    setSeoDescription(section.seoDescription);
    setStatus(section.status);
  }, [section]);

  async function saveContent() {
    const saved = await updateMutation.mutateAsync({
      id: section.id,
      input: { title, body, seoTitle, seoDescription, status }
    });

    trackAnalyticsEvent("admin_content_saved", {
      content_id: saved.id,
      surface: saved.surface,
      status: saved.status
    });

    setLastSavedId(section.id);
  }

  return (
    <Card title={section.surface} description={section.title}>
      <div className="grid gap-4">
        <label className="grid gap-2 text-sm">
          <span>Title</span>
          <Input onChange={(event) => setTitle(event.target.value)} value={title} />
        </label>
        <label className="grid gap-2 text-sm">
          <span>Body</span>
          <textarea
            className="rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--background)] px-4 py-3 text-sm text-[color:var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent-500)]"
            onChange={(event) => setBody(event.target.value)}
            rows={3}
            value={body}
          />
        </label>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm">
            <span>SEO title</span>
            <Input onChange={(event) => setSeoTitle(event.target.value)} value={seoTitle} />
          </label>
          <label className="grid gap-2 text-sm">
            <span>SEO description</span>
            <Input onChange={(event) => setSeoDescription(event.target.value)} value={seoDescription} />
          </label>
        </div>
        <label className="grid gap-2 text-sm">
          <span>Status</span>
          <Select onChange={(event) => setStatus(event.target.value as ContentSectionDto["status"])} value={status}>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </Select>
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <Button disabled={updateMutation.isPending} onClick={saveContent}>
            {updateMutation.isPending && updateMutation.variables?.id === section.id ? "Saving..." : "Save content"}
          </Button>
          {lastSavedId === section.id && updateMutation.isSuccess ? <Badge tone="success">Saved via `PATCH /api/admin/content/:id`.</Badge> : null}
        </div>
      </div>
    </Card>
  );
}

/* ─── Announcements Editor ─── */

type AnnouncementControlsProps = {
  announcements: Announcement[];
};

export function AnnouncementsEditor({ announcements }: AnnouncementControlsProps) {
  const updateMutation = useUpdateAdminAnnouncementMutation();
  const createMutation = useCreateAdminAnnouncementMutation();
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[color:var(--muted-foreground)]">{announcements.length} announcements</p>
        <Button onClick={() => setShowCreate(!showCreate)}>{showCreate ? "Cancel" : "New announcement"}</Button>
      </div>
      {showCreate ? <AnnouncementCreateCard createMutation={createMutation} onCreated={() => setShowCreate(false)} /> : null}
      {announcements.map((announcement) => (
        <AnnouncementEditorCard key={announcement.id} announcement={announcement} updateMutation={updateMutation} />
      ))}
      {updateMutation.isError ? <Badge tone="danger">{getMutationMessage(updateMutation.error)}</Badge> : null}
      {createMutation.isError ? <Badge tone="danger">{getMutationMessage(createMutation.error)}</Badge> : null}
    </div>
  );
}

function AnnouncementCreateCard({
  createMutation,
  onCreated
}: {
  createMutation: ReturnType<typeof useCreateAdminAnnouncementMutation>;
  onCreated: () => void;
}) {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [summary, setSummary] = useState("");
  const [category, setCategory] = useState("Product");

  async function handleCreate() {
    await createMutation.mutateAsync({ slug, title, summary, category });

    trackAnalyticsEvent("admin_announcement_created", { title, category });

    onCreated();
  }

  return (
    <Card title="New announcement">
      <div className="grid gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm">
            <span>Title</span>
            <Input onChange={(event) => setTitle(event.target.value)} value={title} />
          </label>
          <label className="grid gap-2 text-sm">
            <span>Slug</span>
            <Input onChange={(event) => setSlug(event.target.value)} placeholder="e.g. my-announcement" value={slug} />
          </label>
        </div>
        <label className="grid gap-2 text-sm">
          <span>Summary</span>
          <Input onChange={(event) => setSummary(event.target.value)} value={summary} />
        </label>
        <label className="grid gap-2 text-sm">
          <span>Category</span>
          <Select onChange={(event) => setCategory(event.target.value)} value={category}>
            <option value="Product">Product</option>
            <option value="Platform">Platform</option>
            <option value="Ops">Ops</option>
            <option value="Finance">Finance</option>
          </Select>
        </label>
        <Button disabled={createMutation.isPending || !title.trim() || !slug.trim()} onClick={handleCreate}>
          {createMutation.isPending ? "Creating..." : "Create announcement"}
        </Button>
      </div>
    </Card>
  );
}

function AnnouncementEditorCard({
  announcement,
  updateMutation
}: {
  announcement: Announcement;
  updateMutation: ReturnType<typeof useUpdateAdminAnnouncementMutation>;
}) {
  const [title, setTitle] = useState(announcement.title);
  const [summary, setSummary] = useState(announcement.summary);
  const [category, setCategory] = useState(announcement.category);
  const [lastSavedId, setLastSavedId] = useState<string | null>(null);

  useEffect(() => {
    setTitle(announcement.title);
    setSummary(announcement.summary);
    setCategory(announcement.category);
  }, [announcement]);

  async function saveAnnouncement() {
    const saved = await updateMutation.mutateAsync({
      id: announcement.id,
      input: { title, summary, category }
    });

    trackAnalyticsEvent("admin_announcement_saved", {
      announcement_id: saved.id,
      category: saved.category
    });

    setLastSavedId(announcement.id);
  }

  return (
    <Card title={announcement.title} description={announcement.publishedAt.slice(0, 10)}>
      <div className="grid gap-4">
        <label className="grid gap-2 text-sm">
          <span>Title</span>
          <Input onChange={(event) => setTitle(event.target.value)} value={title} />
        </label>
        <label className="grid gap-2 text-sm">
          <span>Summary</span>
          <Input onChange={(event) => setSummary(event.target.value)} value={summary} />
        </label>
        <label className="grid gap-2 text-sm">
          <span>Category</span>
          <Select onChange={(event) => setCategory(event.target.value)} value={category}>
            <option value="Product">Product</option>
            <option value="Platform">Platform</option>
            <option value="Ops">Ops</option>
            <option value="Finance">Finance</option>
          </Select>
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <Button disabled={updateMutation.isPending} onClick={saveAnnouncement}>
            {updateMutation.isPending && updateMutation.variables?.id === announcement.id ? "Saving..." : "Save announcement"}
          </Button>
          {lastSavedId === announcement.id && updateMutation.isSuccess ? <Badge tone="success">Saved via `PATCH /api/admin/announcements/:id`.</Badge> : null}
        </div>
      </div>
    </Card>
  );
}
