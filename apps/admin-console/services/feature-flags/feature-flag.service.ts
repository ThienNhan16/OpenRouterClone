import type { FeatureFlagDto, UpdateFeatureFlagRequest } from "@openroute/types";

export interface FeatureFlagService {
  listFeatureFlags(): Promise<FeatureFlagDto[]>;
  updateFeatureFlag(id: string, input: UpdateFeatureFlagRequest): Promise<FeatureFlagDto>;
}

export function normalizeFeatureFlagsPayload(payload: FeatureFlagDto[]) {
  return payload;
}

export function normalizeFeatureFlagPayload(payload: FeatureFlagDto) {
  return payload;
}
