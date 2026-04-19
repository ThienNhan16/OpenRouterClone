import { apiClient } from "@openroute/api-client";
import type { ContentSectionDto, UpdateContentRequest } from "@openroute/types";

import type { ContentService } from "./content.service";

export const contentHttpService: ContentService = {
  async listContent() {
    return apiClient.get<ContentSectionDto[]>("/api/admin/content");
  },

  async updateContent(id, input) {
    return apiClient.patch<ContentSectionDto>(`/api/admin/content/${encodeURIComponent(id)}`, input);
  }
};
