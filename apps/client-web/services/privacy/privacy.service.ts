import type { PrivacySettingsDto, UpdatePrivacySettingsRequest } from "@openroute/types";

export interface PrivacyService {
  getPrivacySettings(): Promise<PrivacySettingsDto>;
  updatePrivacySettings(input: UpdatePrivacySettingsRequest): Promise<PrivacySettingsDto>;
}

export function normalizePrivacyPayload(payload: PrivacySettingsDto) {
  return payload;
}
