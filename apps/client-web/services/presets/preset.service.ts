import type { CreatePresetRequest, PresetDto, UpdatePresetRequest } from "@openroute/types";

export interface PresetService {
  listPresets(): Promise<PresetDto[]>;
  createPreset(input: CreatePresetRequest): Promise<PresetDto>;
  updatePreset(id: string, input: UpdatePresetRequest): Promise<PresetDto>;
  deletePreset(id: string): Promise<{ ok: true; id: string }>;
}

export function normalizePresetsPayload(payload: PresetDto[]) {
  return payload;
}

export function normalizePresetPayload(payload: PresetDto) {
  return payload;
}
