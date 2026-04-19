"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { UpdatePrivacySettingsRequest } from "@openroute/types";

import { privacyService } from "@/services/privacy";

export const privacyQueryKey = ["privacy-settings"] as const;

export function usePrivacySettingsQuery() {
  return useQuery({
    queryKey: privacyQueryKey,
    queryFn: () => privacyService.getPrivacySettings()
  });
}

export function useUpdatePrivacySettingsMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdatePrivacySettingsRequest) => privacyService.updatePrivacySettings(input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: privacyQueryKey }),
        queryClient.invalidateQueries({ queryKey: ["workspace"] })
      ]);
    }
  });
}
