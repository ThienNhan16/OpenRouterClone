"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CreateApiKeyRequest } from "@openroute/types";

import { apiKeyService } from "@/services/api-keys";

export const apiKeyQueryKey = ["api-keys"] as const;

export function useApiKeysQuery() {
  return useQuery({
    queryKey: apiKeyQueryKey,
    queryFn: () => apiKeyService.listApiKeys()
  });
}

export function useCreateApiKeyMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateApiKeyRequest) => apiKeyService.createApiKey(input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: apiKeyQueryKey }),
        queryClient.invalidateQueries({ queryKey: ["workspace"] })
      ]);
    }
  });
}

export function useRevokeApiKeyMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => apiKeyService.revokeApiKey(id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: apiKeyQueryKey }),
        queryClient.invalidateQueries({ queryKey: ["workspace"] })
      ]);
    }
  });
}
