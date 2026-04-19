import { apiClient } from "@openroute/api-client";
import type { ProviderAdminDto, UpdateProviderRequest } from "@openroute/types";

import type { ProviderService } from "./provider.service";
import { normalizeProviderPayload, normalizeProvidersPayload } from "./provider.service";

export const providerHttpService: ProviderService = {
  async listProviders() {
    const response = await apiClient.get<ProviderAdminDto[]>("/api/admin/providers");
    return normalizeProvidersPayload(response);
  },
  async updateProvider(id: string, input: UpdateProviderRequest) {
    const response = await apiClient.patch<ProviderAdminDto>(`/api/admin/providers/${id}`, input);
    return normalizeProviderPayload(response);
  }
};
