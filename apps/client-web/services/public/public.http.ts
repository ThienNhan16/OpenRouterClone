import { apiClient } from "@openroute/api-client";
import type {
  Announcement,
  AppsPageDto,
  DocNavNode,
  DocPageDto,
  EnterprisePageDto,
  HomePageDto,
  ModelDetailDto,
  ModelListParams,
  PaginatedResponse,
  PricingPageDto,
  RankingRow,
  RankingsPageDto
} from "@openroute/types";

import type { PublicService } from "./public.service";
import { normalizeDocPage, normalizeModelDetail, normalizeModelListResponse } from "./public.service";

export const publicHttpService: PublicService = {
  async getHomePage() {
    return apiClient.get<HomePageDto>("/api/public/stats");
  },
  async getPricingPage() {
    return apiClient.get<PricingPageDto>("/api/public/pricing");
  },
  async getEnterprisePage() {
    return apiClient.get<EnterprisePageDto>("/api/public/enterprise");
  },
  async getAppsPage() {
    return apiClient.get<AppsPageDto>("/api/public/apps");
  },
  async getRankings() {
    return apiClient.get<RankingRow[]>("/api/public/rankings");
  },
  async getRankingsPage() {
    return apiClient.get<RankingsPageDto>("/api/public/rankings-page");
  },
  async getAnnouncements() {
    return apiClient.get<Announcement[]>("/api/public/announcements");
  },
  async listModels(params: ModelListParams) {
    const response = await apiClient.get<PaginatedResponse<ModelDetailDto>>("/api/public/models", {
      params
    });
    return normalizeModelListResponse(response);
  },
  async getModelBySlug(slug: string) {
    const response = await apiClient.get<ModelDetailDto | null>(`/api/public/models/${slug}`);
    return normalizeModelDetail(response);
  },
  async getDocTree() {
    return apiClient.get<DocNavNode[]>("/api/public/docs-tree");
  },
  async getDocPage(slug: string[]) {
    const response = await apiClient.get<DocPageDto | null>(`/api/public/docs/${slug.join("/")}`);
    return normalizeDocPage(response);
  }
};
