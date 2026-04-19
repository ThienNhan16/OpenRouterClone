"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { UpdateProviderRequest } from "@openroute/types";

import { providerService } from "@/services/providers";

export const adminProviderQueryKey = ["admin-providers"] as const;

export function useAdminProvidersQuery() {
  return useQuery({
    queryKey: adminProviderQueryKey,
    queryFn: () => providerService.listProviders()
  });
}

export function useUpdateAdminProviderMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateProviderRequest }) =>
      providerService.updateProvider(id, input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminProviderQueryKey }),
        queryClient.invalidateQueries({ queryKey: ["admin-workspace"] })
      ]);
    }
  });
}
