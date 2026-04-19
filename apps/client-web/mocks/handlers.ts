import { http, HttpResponse } from "msw";
import type {
  CreateApiKeyRequest,
  CreatePresetRequest,
  UpdatePresetRequest,
  UpdatePrivacySettingsRequest,
  UpdateRoutingPolicyRequest
} from "@openroute/types";

import {
  createClientApiKey,
  createClientPreset,
  applyClientRoutingPolicy,
  deleteClientPreset,
  getClientPrivacySettings,
  getClientRoutingPolicy,
  getClientWorkspaceSnapshot,
  listClientApiKeys,
  listClientPresets,
  revokeClientApiKey,
  updateClientPreset,
  updateClientPrivacySettings,
  updateClientRoutingPolicy
} from "@/mocks/state";
import { publicMockService } from "@/services/public/public.mock";
import { workspaceMockService } from "@/services/workspace/workspace.mock";

export const handlers = [
  http.get("*/api/public/stats", async () => HttpResponse.json(await publicMockService.getHomePage())),
  http.get("*/api/public/pricing", async () => HttpResponse.json(await publicMockService.getPricingPage())),
  http.get("*/api/public/enterprise", async () => HttpResponse.json(await publicMockService.getEnterprisePage())),
  http.get("*/api/public/apps", async () => HttpResponse.json(await publicMockService.getAppsPage())),
  http.get("*/api/public/rankings", async () => HttpResponse.json(await publicMockService.getRankings())),
  http.get("*/api/public/rankings-page", async () => HttpResponse.json(await publicMockService.getRankingsPage())),
  http.get("*/api/public/announcements", async () => HttpResponse.json(await publicMockService.getAnnouncements())),
  http.get("*/api/public/models", async ({ request }) => {
    const url = new URL(request.url);

    return HttpResponse.json(
      await publicMockService.listModels({
        page: Number(url.searchParams.get("page") ?? "1"),
        page_size: Number(url.searchParams.get("page_size") ?? "6"),
        search: url.searchParams.get("search") ?? undefined,
        modality: url.searchParams.get("modality") ?? undefined,
        sort_by: (url.searchParams.get("sort_by") as "name" | "price" | "context_length" | null) ?? undefined,
        sort_order: (url.searchParams.get("sort_order") as "asc" | "desc" | null) ?? undefined,
        featured: url.searchParams.get("featured") === "true" ? true : undefined
      })
    );
  }),
  http.get(/\/api\/public\/models\/(.+)/, async ({ request }) => {
    const slug = new URL(request.url).pathname.replace(/^.*\/api\/public\/models\//, "");
    return HttpResponse.json(await publicMockService.getModelBySlug(slug));
  }),
  http.get("*/api/public/docs-tree", async () => HttpResponse.json(await publicMockService.getDocTree())),
  http.get(/\/api\/public\/docs\/(.+)/, async ({ request }) => {
    const slug = new URL(request.url).pathname.replace("/api/public/docs/", "").split("/").filter(Boolean);
    return HttpResponse.json(await publicMockService.getDocPage(slug));
  }),
  http.post("*/api/public/contact-sales", async () => HttpResponse.json({ ok: true })),
  http.get("*/api/dashboard/overview", async () => HttpResponse.json(getClientWorkspaceSnapshot())),
  http.get("*/api/api-keys", async () => HttpResponse.json(listClientApiKeys())),
  http.post("*/api/api-keys", async ({ request }) => {
    const payload = (await request.json()) as CreateApiKeyRequest;
    return HttpResponse.json(createClientApiKey(payload), { status: 201 });
  }),
  http.patch("*/api/api-keys/:id/revoke", async ({ params }) => {
    const apiKey = revokeClientApiKey(String(params.id));

    if (!apiKey) {
      return HttpResponse.json({ code: "not_found", message: "API key not found." }, { status: 404, statusText: "Not Found" });
    }

    return HttpResponse.json(apiKey);
  }),
  http.get("*/api/credits/balance", async () => HttpResponse.json(getClientWorkspaceSnapshot().wallet)),
  http.get("*/api/billing/transactions", async () => HttpResponse.json(getClientWorkspaceSnapshot().billing)),
  http.get("*/api/usage/summary", async () => {
    const workspace = getClientWorkspaceSnapshot();
    return HttpResponse.json({
      points: workspace.usagePoints,
      breakdown: workspace.usageBreakdown
    });
  }),
  http.get("*/api/logs", async () => HttpResponse.json(getClientWorkspaceSnapshot().logs)),
  http.get("*/api/presets", async () => HttpResponse.json(listClientPresets())),
  http.post("*/api/presets", async ({ request }) => {
    const payload = (await request.json()) as CreatePresetRequest;
    return HttpResponse.json(createClientPreset(payload), { status: 201 });
  }),
  http.patch("*/api/presets/:id", async ({ params, request }) => {
    const payload = (await request.json()) as UpdatePresetRequest;
    const preset = updateClientPreset(String(params.id), payload);

    if (!preset) {
      return HttpResponse.json({ code: "not_found", message: "Preset not found." }, { status: 404, statusText: "Not Found" });
    }

    return HttpResponse.json(preset);
  }),
  http.delete("*/api/presets/:id", async ({ params }) => {
    const preset = deleteClientPreset(String(params.id));

    if (!preset) {
      return HttpResponse.json({ code: "not_found", message: "Preset not found." }, { status: 404, statusText: "Not Found" });
    }

    return HttpResponse.json({ ok: true, id: preset.id });
  }),
  http.get("*/api/settings/routing-policy", async () => HttpResponse.json(getClientRoutingPolicy())),
  http.patch("*/api/settings/routing-policy", async ({ request }) => {
    const payload = (await request.json()) as UpdateRoutingPolicyRequest;
    return HttpResponse.json(updateClientRoutingPolicy(payload));
  }),
  http.post("*/api/settings/routing-policy/apply", async () => HttpResponse.json(applyClientRoutingPolicy())),
  http.get("*/api/settings/privacy", async () => HttpResponse.json(getClientPrivacySettings())),
  http.patch("*/api/settings/privacy", async ({ request }) => {
    const payload = (await request.json()) as UpdatePrivacySettingsRequest;
    return HttpResponse.json(updateClientPrivacySettings(payload));
  }),
  http.post("*/api/playground/chat", async ({ request }) => {
    const payload = (await request.json()) as {
      model: string;
      prompt: string;
      preset?: string;
    };

    return HttpResponse.json(await workspaceMockService.sendPlaygroundMessage(payload));
  })
];
