"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { UpdateFeatureFlagRequest } from "@openroute/types";

import { featureFlagService } from "@/services/feature-flags";

export const adminFeatureFlagQueryKey = ["admin-feature-flags"] as const;

export function useAdminFeatureFlagsQuery() {
  return useQuery({
    queryKey: adminFeatureFlagQueryKey,
    queryFn: () => featureFlagService.listFeatureFlags()
  });
}

export function useUpdateAdminFeatureFlagMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateFeatureFlagRequest }) =>
      featureFlagService.updateFeatureFlag(id, input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminFeatureFlagQueryKey }),
        queryClient.invalidateQueries({ queryKey: ["admin-workspace"] })
      ]);
    }
  });
}
