"use client";

import { useMutation, useQuery } from "@tanstack/react-query";

import { workspaceService } from "@/services/workspace";

export function useWorkspaceQuery() {
  return useQuery({
    queryKey: ["workspace"],
    queryFn: () => workspaceService.getWorkspace()
  });
}

export function usePlaygroundMutation() {
  return useMutation({
    mutationFn: (input: { model: string; prompt: string; preset?: string }) =>
      workspaceService.sendPlaygroundMessage(input)
  });
}
