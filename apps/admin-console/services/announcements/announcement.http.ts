import { apiClient } from "@openroute/api-client";
import type { Announcement, CreateAnnouncementRequest, UpdateAnnouncementRequest } from "@openroute/types";

import type { AnnouncementService } from "./announcement.service";

export const announcementHttpService: AnnouncementService = {
  async listAnnouncements() {
    return apiClient.get<Announcement[]>("/api/admin/announcements");
  },

  async createAnnouncement(input) {
    return apiClient.post<Announcement>("/api/admin/announcements", input);
  },

  async updateAnnouncement(id, input) {
    return apiClient.patch<Announcement>(`/api/admin/announcements/${encodeURIComponent(id)}`, input);
  }
};
