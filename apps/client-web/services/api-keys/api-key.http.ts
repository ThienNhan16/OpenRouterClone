import { apiClient } from "@openroute/api-client";
import type { ApiKeyDto, CreateApiKeyRequest } from "@openroute/types";

import type { ApiKeyService } from "./api-key.service";
import { normalizeApiKeyPayload, normalizeApiKeysPayload } from "./api-key.service";

export const apiKeyHttpService: ApiKeyService = {
  async listApiKeys() {
    const response = await apiClient.get<ApiKeyDto[]>("/api/api-keys");
    return normalizeApiKeysPayload(response);
  },
  async createApiKey(input: CreateApiKeyRequest) {
    const response = await apiClient.post<ApiKeyDto>("/api/api-keys", input);
    return normalizeApiKeyPayload(response);
  },
  async revokeApiKey(id: string) {
    const response = await apiClient.patch<ApiKeyDto>(`/api/api-keys/${id}/revoke`);
    return normalizeApiKeyPayload(response);
  }
};
