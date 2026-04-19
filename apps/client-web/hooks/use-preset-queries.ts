"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CreatePresetRequest, UpdatePresetRequest } from "@openroute/types";

import { presetService } from "@/services/presets";

export const presetQueryKey = ["presets"] as const;

export function usePresetsQuery() {
  return useQuery({
    queryKey: presetQueryKey,
    queryFn: () => presetService.listPresets()
  });
}

export function useCreatePresetMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreatePresetRequest) => presetService.createPreset(input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: presetQueryKey }),
        queryClient.invalidateQueries({ queryKey: ["workspace"] })
      ]);
    }
  });
}

export function useUpdatePresetMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdatePresetRequest }) =>
      presetService.updatePreset(id, input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: presetQueryKey }),
        queryClient.invalidateQueries({ queryKey: ["workspace"] })
      ]);
    }
  });
}

export function useDeletePresetMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => presetService.deletePreset(id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: presetQueryKey }),
        queryClient.invalidateQueries({ queryKey: ["workspace"] })
      ]);
    }
  });
}
