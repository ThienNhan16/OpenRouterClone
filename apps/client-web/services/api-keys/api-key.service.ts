import type { ApiKeyDto, CreateApiKeyRequest } from "@openroute/types";

export interface ApiKeyService {
  listApiKeys(): Promise<ApiKeyDto[]>;
  createApiKey(input: CreateApiKeyRequest): Promise<ApiKeyDto>;
  revokeApiKey(id: string): Promise<ApiKeyDto>;
}

export function normalizeApiKeysPayload(payload: ApiKeyDto[]) {
  return payload;
}

export function normalizeApiKeyPayload(payload: ApiKeyDto) {
  return payload;
}
