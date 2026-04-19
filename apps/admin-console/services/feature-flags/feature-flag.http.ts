import { apiClient } from "@openroute/api-client";
import type { FeatureFlagDto, UpdateFeatureFlagRequest } from "@openroute/types";

import type { FeatureFlagService } from "./feature-flag.service";
import { normalizeFeatureFlagPayload, normalizeFeatureFlagsPayload } from "./feature-flag.service";

export const featureFlagHttpService: FeatureFlagService = {
  async listFeatureFlags() {
    const response = await apiClient.get<FeatureFlagDto[]>("/api/admin/feature-flags");
    return normalizeFeatureFlagsPayload(response);
  },
  async updateFeatureFlag(id: string, input: UpdateFeatureFlagRequest) {
    const response = await apiClient.patch<FeatureFlagDto>(`/api/admin/feature-flags/${id}`, input);
    return normalizeFeatureFlagPayload(response);
  }
};
