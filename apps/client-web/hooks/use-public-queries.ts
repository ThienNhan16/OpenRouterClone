"use client";

import { useQuery } from "@tanstack/react-query";

import type { ModelListParams } from "@openroute/types";

import { publicService } from "@/services/public";

export function useHomePageQuery() {
  return useQuery({
    queryKey: ["public", "home"],
    queryFn: () => publicService.getHomePage()
  });
}

export function usePricingPageQuery() {
  return useQuery({
    queryKey: ["public", "pricing"],
    queryFn: () => publicService.getPricingPage()
  });
}

export function useEnterprisePageQuery() {
  return useQuery({
    queryKey: ["public", "enterprise"],
    queryFn: () => publicService.getEnterprisePage()
  });
}

export function useAppsPageQuery() {
  return useQuery({
    queryKey: ["public", "apps"],
    queryFn: () => publicService.getAppsPage()
  });
}

export function useRankingsQuery() {
  return useQuery({
    queryKey: ["public", "rankings"],
    queryFn: () => publicService.getRankings()
  });
}

export function useRankingsPageQuery() {
  return useQuery({
    queryKey: ["public", "rankings-page"],
    queryFn: () => publicService.getRankingsPage()
  });
}

export function useAnnouncementsQuery() {
  return useQuery({
    queryKey: ["public", "announcements"],
    queryFn: () => publicService.getAnnouncements()
  });
}

export function useModelsQuery(params: ModelListParams) {
  return useQuery({
    queryKey: ["public", "models", params],
    queryFn: () => publicService.listModels(params)
  });
}

export function useModelDetailQuery(slug: string) {
  return useQuery({
    queryKey: ["public", "models", slug],
    queryFn: () => publicService.getModelBySlug(slug),
    enabled: Boolean(slug)
  });
}

export function useDocTreeQuery() {
  return useQuery({
    queryKey: ["public", "docs-tree"],
    queryFn: () => publicService.getDocTree()
  });
}

export function useDocPageQuery(slug: string[]) {
  return useQuery({
    queryKey: ["public", "docs", slug],
    queryFn: () => publicService.getDocPage(slug)
  });
}
