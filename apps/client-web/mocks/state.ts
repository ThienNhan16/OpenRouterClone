import type {
  ApiKeyDto,
  ClientWorkspaceDto,
  CreateApiKeyRequest,
  CreatePresetRequest,
  PrivacySettingsDto,
  PresetDto,
  RoutingPolicyDto,
  UpdatePresetRequest,
  UpdatePrivacySettingsRequest
} from "@openroute/types";

import { createWorkspaceFixture } from "@/services/workspace/workspace.mock";

type ClientMockState = {
  workspace: ClientWorkspaceDto;
};

const clientMockState: ClientMockState = {
  workspace: createWorkspaceFixture()
};

function clone<T>(value: T) {
  return structuredClone(value);
}

function buildApiKeyPrefix(label: string) {
  return `or_live_${label.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 12) || "key"}`;
}

export function resetClientMockState() {
  clientMockState.workspace = createWorkspaceFixture();
}

export function getClientWorkspaceSnapshot() {
  return clone(clientMockState.workspace);
}

export function listClientApiKeys() {
  return clone(clientMockState.workspace.apiKeys);
}

export function createClientApiKey(input: CreateApiKeyRequest): ApiKeyDto {
  const nextKey: ApiKeyDto = {
    id: `key_${Date.now()}`,
    label: input.label,
    keyPrefix: buildApiKeyPrefix(input.label),
    scopes: ["responses.create", "responses.stream"],
    monthlyLimit: input.monthlyLimit,
    dailyLimit: Math.max(25, Math.floor(input.monthlyLimit / 30)),
    rpmLimit: input.rpmLimit,
    status: "active",
    expiresAt: null,
    lastUsedAt: null
  };

  clientMockState.workspace.apiKeys = [nextKey, ...clientMockState.workspace.apiKeys];
  return clone(nextKey);
}

export function revokeClientApiKey(id: string) {
  const apiKey = clientMockState.workspace.apiKeys.find((item) => item.id === id);

  if (!apiKey) {
    return null;
  }

  apiKey.status = "revoked";
  apiKey.lastUsedAt = apiKey.lastUsedAt ?? new Date().toISOString();

  return clone(apiKey);
}

export function getClientPrivacySettings(): PrivacySettingsDto {
  return clone(clientMockState.workspace.privacy);
}

export function updateClientPrivacySettings(input: UpdatePrivacySettingsRequest): PrivacySettingsDto {
  clientMockState.workspace.privacy = {
    ...clientMockState.workspace.privacy,
    ...input
  };

  clientMockState.workspace.routingPolicy = {
    ...clientMockState.workspace.routingPolicy,
    privacyMode: clientMockState.workspace.privacy.privacyMode
  };

  return clone(clientMockState.workspace.privacy);
}

export function listClientPresets() {
  return clone(clientMockState.workspace.presets);
}

export function createClientPreset(input: CreatePresetRequest): PresetDto {
  const nextPreset: PresetDto = {
    id: `preset_${Date.now()}`,
    version: 1,
    ...input
  };

  clientMockState.workspace.presets = [nextPreset, ...clientMockState.workspace.presets];
  return clone(nextPreset);
}

export function updateClientPreset(id: string, input: UpdatePresetRequest) {
  const preset = clientMockState.workspace.presets.find((item) => item.id === id);

  if (!preset) {
    return null;
  }

  Object.assign(preset, input, {
    version: preset.version + 1
  });

  return clone(preset);
}

export function deleteClientPreset(id: string) {
  const index = clientMockState.workspace.presets.findIndex((item) => item.id === id);

  if (index === -1) {
    return null;
  }

  const [removedPreset] = clientMockState.workspace.presets.splice(index, 1);
  return clone(removedPreset);
}

export function getClientRoutingPolicy(): RoutingPolicyDto {
  return clone(clientMockState.workspace.routingPolicy);
}

export function updateClientRoutingPolicy(
  input: Pick<RoutingPolicyDto, "name" | "primaryStrategy" | "fallbackEnabled" | "ordering" | "privacyMode" | "zdrOnly" | "notes">
) {
  clientMockState.workspace.routingPolicy = {
    ...clientMockState.workspace.routingPolicy,
    ...input,
    ordering: input.ordering.map((lane) => lane.trim()).filter(Boolean),
    updatedAt: new Date().toISOString()
  };

  clientMockState.workspace.privacy = {
    ...clientMockState.workspace.privacy,
    privacyMode: clientMockState.workspace.routingPolicy.privacyMode
  };

  return clone(clientMockState.workspace.routingPolicy);
}

export function applyClientRoutingPolicy() {
  clientMockState.workspace.routingPolicy = {
    ...clientMockState.workspace.routingPolicy,
    appliedAt: new Date().toISOString()
  };

  return clone(clientMockState.workspace.routingPolicy);
}
