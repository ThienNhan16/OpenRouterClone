"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CreateAnnouncementRequest, UpdateAnnouncementRequest } from "@openroute/types";

import { announcementService } from "@/services/announcements";

export const adminAnnouncementQueryKey = ["admin-announcements"] as const;

export function useAdminAnnouncementsQuery() {
  return useQuery({
    queryKey: adminAnnouncementQueryKey,
    queryFn: () => announcementService.listAnnouncements()
  });
}

export function useCreateAdminAnnouncementMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateAnnouncementRequest) =>
      announcementService.createAnnouncement(input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminAnnouncementQueryKey }),
        queryClient.invalidateQueries({ queryKey: ["admin-workspace"] })
      ]);
    }
  });
}

export function useUpdateAdminAnnouncementMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateAnnouncementRequest }) =>
      announcementService.updateAnnouncement(id, input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminAnnouncementQueryKey }),
        queryClient.invalidateQueries({ queryKey: ["admin-workspace"] })
      ]);
    }
  });
}
