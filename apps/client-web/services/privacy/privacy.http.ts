import { apiClient } from "@openroute/api-client";
import type { PrivacySettingsDto, UpdatePrivacySettingsRequest } from "@openroute/types";

import type { PrivacyService } from "./privacy.service";
import { normalizePrivacyPayload } from "./privacy.service";

export const privacyHttpService: PrivacyService = {
  async getPrivacySettings() {
    const response = await apiClient.get<PrivacySettingsDto>("/api/settings/privacy");
    return normalizePrivacyPayload(response);
  },
  async updatePrivacySettings(input: UpdatePrivacySettingsRequest) {
    const response = await apiClient.patch<PrivacySettingsDto>("/api/settings/privacy", input);
    return normalizePrivacyPayload(response);
  }
};
