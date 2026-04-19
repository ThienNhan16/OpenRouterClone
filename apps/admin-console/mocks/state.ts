import type {
  AdminWorkspaceDto,
  Announcement,
  AuditLogDto,
  ContentSectionDto,
  CreateAnnouncementRequest,
  FeatureFlagDto,
  ProviderAdminDto,
  UpdateAnnouncementRequest,
  UpdateContentRequest,
  UpdateFeatureFlagRequest,
  UpdateProviderRequest
} from "@openroute/types";

import { createAdminWorkspaceFixture } from "@/services/admin/admin.mock";

type AdminMockState = {
  workspace: AdminWorkspaceDto;
};

const adminMockState: AdminMockState = {
  workspace: createAdminWorkspaceFixture()
};

function clone<T>(value: T) {
  return structuredClone(value);
}

function pushAuditLog(entry: Pick<AuditLogDto, "action" | "object" | "outcome">) {
  const nextLog: AuditLogDto = {
    id: `audit_${Date.now()}`,
    actor: "ops@openroute.dev",
    action: entry.action,
    object: entry.object,
    outcome: entry.outcome,
    createdAt: new Date().toISOString()
  };

  adminMockState.workspace.auditLogs = [nextLog, ...adminMockState.workspace.auditLogs];
}

export function resetAdminMockState() {
  adminMockState.workspace = createAdminWorkspaceFixture();
}

export function getAdminWorkspaceSnapshot() {
  return clone(adminMockState.workspace);
}

export function listAdminProviders() {
  return clone(adminMockState.workspace.providers);
}

export function updateAdminProvider(id: string, input: UpdateProviderRequest) {
  const provider = adminMockState.workspace.providers.find((item) => item.id === id);

  if (!provider) {
    return null;
  }

  Object.assign(provider, {
    ...input,
    regions: input.regions.map((region) => region.trim()).filter(Boolean)
  });

  const overviewProvider = adminMockState.workspace.overview.topProviders.find((item) => item.name === provider.name);

  if (overviewProvider) {
    overviewProvider.health = provider.status;
  }

  pushAuditLog({
    action: "provider.update",
    object: provider.name,
    outcome: "success"
  });

  return clone(provider);
}

export function listAdminFeatureFlags() {
  return clone(adminMockState.workspace.featureFlags);
}

export function updateAdminFeatureFlag(id: string, input: UpdateFeatureFlagRequest) {
  const featureFlag = adminMockState.workspace.featureFlags.find((item) => item.id === id);

  if (!featureFlag) {
    return null;
  }

  Object.assign(featureFlag, input);

  pushAuditLog({
    action: "feature_flag.update",
    object: featureFlag.key,
    outcome: "success"
  });

  return clone(featureFlag);
}

export function listAdminContent() {
  return clone(adminMockState.workspace.content);
}

export function updateAdminContent(id: string, input: UpdateContentRequest) {
  const content = adminMockState.workspace.content.find((item) => item.id === id);

  if (!content) {
    return null;
  }

  Object.assign(content, { ...input, updatedAt: new Date().toISOString() });

  pushAuditLog({
    action: "content.update",
    object: content.surface,
    outcome: "success"
  });

  return clone(content);
}

export function listAdminAnnouncements() {
  return clone(adminMockState.workspace.announcements);
}

export function createAdminAnnouncement(input: CreateAnnouncementRequest) {
  const announcement: Announcement = {
    id: `admin_ann_${Date.now()}`,
    slug: input.slug,
    title: input.title,
    summary: input.summary,
    category: input.category,
    publishedAt: new Date().toISOString()
  };

  adminMockState.workspace.announcements = [announcement, ...adminMockState.workspace.announcements];

  pushAuditLog({
    action: "announcement.create",
    object: announcement.title,
    outcome: "success"
  });

  return clone(announcement);
}

export function updateAdminAnnouncement(id: string, input: UpdateAnnouncementRequest) {
  const announcement = adminMockState.workspace.announcements.find((item) => item.id === id);

  if (!announcement) {
    return null;
  }

  Object.assign(announcement, input);

  pushAuditLog({
    action: "announcement.update",
    object: announcement.title,
    outcome: "success"
  });

  return clone(announcement);
}
