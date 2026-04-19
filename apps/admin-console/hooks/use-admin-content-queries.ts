"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { UpdateContentRequest } from "@openroute/types";

import { contentService } from "@/services/content";

export const adminContentQueryKey = ["admin-content"] as const;

export function useAdminContentQuery() {
  return useQuery({
    queryKey: adminContentQueryKey,
    queryFn: () => contentService.listContent()
  });
}

export function useUpdateAdminContentMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateContentRequest }) =>
      contentService.updateContent(id, input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminContentQueryKey }),
        queryClient.invalidateQueries({ queryKey: ["admin-workspace"] })
      ]);
    }
  });
}
