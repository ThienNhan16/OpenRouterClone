import { apiClient } from "@openroute/api-client";
import type { CreatePresetRequest, PresetDto, UpdatePresetRequest } from "@openroute/types";

import type { PresetService } from "./preset.service";
import { normalizePresetPayload, normalizePresetsPayload } from "./preset.service";

export const presetHttpService: PresetService = {
  async listPresets() {
    const response = await apiClient.get<PresetDto[]>("/api/presets");
    return normalizePresetsPayload(response);
  },
  async createPreset(input: CreatePresetRequest) {
    const response = await apiClient.post<PresetDto>("/api/presets", input);
    return normalizePresetPayload(response);
  },
  async updatePreset(id: string, input: UpdatePresetRequest) {
    const response = await apiClient.patch<PresetDto>(`/api/presets/${id}`, input);
    return normalizePresetPayload(response);
  },
  async deletePreset(id: string) {
    return apiClient.delete<{ ok: true; id: string }>(`/api/presets/${id}`);
  }
};
