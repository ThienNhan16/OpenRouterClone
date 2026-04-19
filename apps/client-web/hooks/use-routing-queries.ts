"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { UpdateRoutingPolicyRequest } from "@openroute/types";

import { routingService } from "@/services/routing";

export const routingQueryKey = ["routing-policy"] as const;

export function useRoutingPolicyQuery() {
  return useQuery({
    queryKey: routingQueryKey,
    queryFn: () => routingService.getRoutingPolicy()
  });
}

export function useUpdateRoutingPolicyMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateRoutingPolicyRequest) => routingService.updateRoutingPolicy(input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: routingQueryKey }),
        queryClient.invalidateQueries({ queryKey: ["workspace"] }),
        queryClient.invalidateQueries({ queryKey: ["privacy-settings"] })
      ]);
    }
  });
}

export function useApplyRoutingPolicyMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => routingService.applyRoutingPolicy(),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: routingQueryKey }),
        queryClient.invalidateQueries({ queryKey: ["workspace"] })
      ]);
    }
  });
}
