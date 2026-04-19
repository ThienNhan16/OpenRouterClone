import { http, HttpResponse } from "msw";
import type { CreateAnnouncementRequest, UpdateAnnouncementRequest, UpdateContentRequest, UpdateFeatureFlagRequest, UpdateProviderRequest } from "@openroute/types";

import {
  createAdminAnnouncement,
  getAdminWorkspaceSnapshot,
  listAdminAnnouncements,
  listAdminContent,
  listAdminFeatureFlags,
  listAdminProviders,
  updateAdminAnnouncement,
  updateAdminContent,
  updateAdminFeatureFlag,
  updateAdminProvider
} from "@/mocks/state";

export const handlers = [
  http.get("*/api/admin/overview", async () => HttpResponse.json(getAdminWorkspaceSnapshot())),
  http.get("*/api/admin/users", async () => HttpResponse.json(getAdminWorkspaceSnapshot().users)),
  http.get("*/api/admin/organizations", async () => HttpResponse.json(getAdminWorkspaceSnapshot().organizations)),
  http.get("*/api/admin/providers", async () => HttpResponse.json(listAdminProviders())),
  http.patch("*/api/admin/providers/:id", async ({ params, request }) => {
    const payload = (await request.json()) as UpdateProviderRequest;
    const provider = updateAdminProvider(String(params.id), payload);

    if (!provider) {
      return HttpResponse.json({ code: "not_found", message: "Provider not found." }, { status: 404, statusText: "Not Found" });
    }

    return HttpResponse.json(provider);
  }),
  http.get("*/api/admin/models", async () => HttpResponse.json(getAdminWorkspaceSnapshot().models)),
  http.get("*/api/admin/pricing", async () => HttpResponse.json(getAdminWorkspaceSnapshot().pricing)),
  http.get("*/api/admin/requests", async () => HttpResponse.json(getAdminWorkspaceSnapshot().requests)),
  http.get("*/api/admin/audit-logs", async () => HttpResponse.json(getAdminWorkspaceSnapshot().auditLogs)),
  http.get("*/api/admin/content", async () => HttpResponse.json(listAdminContent())),
  http.patch("*/api/admin/content/:id", async ({ params, request }) => {
    const payload = (await request.json()) as UpdateContentRequest;
    const content = updateAdminContent(String(params.id), payload);

    if (!content) {
      return HttpResponse.json({ code: "not_found", message: "Content section not found." }, { status: 404, statusText: "Not Found" });
    }

    return HttpResponse.json(content);
  }),
  http.get("*/api/admin/announcements", async () => HttpResponse.json(listAdminAnnouncements())),
  http.post("*/api/admin/announcements", async ({ request }) => {
    const payload = (await request.json()) as CreateAnnouncementRequest;
    const announcement = createAdminAnnouncement(payload);
    return HttpResponse.json(announcement, { status: 201 });
  }),
  http.patch("*/api/admin/announcements/:id", async ({ params, request }) => {
    const payload = (await request.json()) as UpdateAnnouncementRequest;
    const announcement = updateAdminAnnouncement(String(params.id), payload);

    if (!announcement) {
      return HttpResponse.json({ code: "not_found", message: "Announcement not found." }, { status: 404, statusText: "Not Found" });
    }

    return HttpResponse.json(announcement);
  }),
  http.get("*/api/admin/feature-flags", async () => HttpResponse.json(listAdminFeatureFlags())),
  http.patch("*/api/admin/feature-flags/:id", async ({ params, request }) => {
    const payload = (await request.json()) as UpdateFeatureFlagRequest;
    const featureFlag = updateAdminFeatureFlag(String(params.id), payload);

    if (!featureFlag) {
      return HttpResponse.json({ code: "not_found", message: "Feature flag not found." }, { status: 404, statusText: "Not Found" });
    }

    return HttpResponse.json(featureFlag);
  })
];
