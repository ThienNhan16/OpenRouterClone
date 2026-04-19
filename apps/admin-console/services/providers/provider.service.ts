import type { ProviderAdminDto, UpdateProviderRequest } from "@openroute/types";

export interface ProviderService {
  listProviders(): Promise<ProviderAdminDto[]>;
  updateProvider(id: string, input: UpdateProviderRequest): Promise<ProviderAdminDto>;
}

export function normalizeProvidersPayload(payload: ProviderAdminDto[]) {
  return payload;
}

export function normalizeProviderPayload(payload: ProviderAdminDto) {
  return payload;
}
