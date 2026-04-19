import type { Announcement, CreateAnnouncementRequest, UpdateAnnouncementRequest } from "@openroute/types";

export interface AnnouncementService {
  listAnnouncements(): Promise<Announcement[]>;
  createAnnouncement(input: CreateAnnouncementRequest): Promise<Announcement>;
  updateAnnouncement(id: string, input: UpdateAnnouncementRequest): Promise<Announcement>;
}
