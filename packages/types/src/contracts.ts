import type {
  ApiKeyDto,
  AdminWorkspaceDto,
  Announcement,
  AppsPageDto,
  ClientWorkspaceDto,
  ContentSectionDto,
  DocNavNode,
  DocPageDto,
  EnterprisePageDto,
  FeatureFlagDto,
  HomePageDto,
  ModelDetailDto,
  ModelListParams,
  PaginatedResponse,
  PlaygroundResponseDto,
  PricingPageDto,
  PrivacySettingsDto,
  ProviderAdminDto,
  RankingRow
} from "./index";

export type SortOrder = "asc" | "desc";
export type ApiMethod = "GET" | "POST" | "PATCH" | "DELETE";

export type StandardListParams = {
  page?: number;
  page_size?: number;
  search?: string;
  sort_by?: string;
  sort_order?: SortOrder;
};

export type ContactSalesRequest = {
  name: string;
  workEmail: string;
  company: string;
  useCase: string;
};

export type PlaygroundChatRequest = {
  model: string;
  prompt: string;
  preset?: string;
};

export type CreatePresetRequest = {
  name: string;
  visibility: "personal" | "org";
  summary: string;
  tags: string[];
  instructions: string;
  defaultModel: string;
  routeHint: string;
};

export type UpdatePresetRequest = CreatePresetRequest;

export type CreateApiKeyRequest = {
  label: string;
  monthlyLimit: number;
  rpmLimit: number;
};

export type UpdatePrivacySettingsRequest = Pick<PrivacySettingsDto, "promptLogging" | "retentionWindow" | "privacyMode">;
export type UpdateRoutingPolicyRequest = Pick<
  ClientWorkspaceDto["routingPolicy"],
  "name" | "primaryStrategy" | "fallbackEnabled" | "ordering" | "privacyMode" | "zdrOnly" | "notes"
>;
export type UpdateProviderRequest = Pick<
  ProviderAdminDto,
  "status" | "loggingMode" | "supportsZdr" | "healthScore" | "regions"
>;
export type UpdateFeatureFlagRequest = Pick<FeatureFlagDto, "state" | "rollout">;
export type UpdateContentRequest = Pick<ContentSectionDto, "title" | "body" | "seoTitle" | "seoDescription" | "status">;
export type CreateAnnouncementRequest = Pick<Announcement, "slug" | "title" | "summary" | "category">;
export type UpdateAnnouncementRequest = Pick<Announcement, "title" | "summary" | "category">;

export type PublicApiContract = {
  "/api/public/stats": { GET: { response: HomePageDto } };
  "/api/public/pricing": { GET: { response: PricingPageDto } };
  "/api/public/enterprise": { GET: { response: EnterprisePageDto } };
  "/api/public/apps": { GET: { response: AppsPageDto } };
  "/api/public/rankings": { GET: { response: RankingRow[] } };
  "/api/public/announcements": { GET: { response: Announcement[] } };
  "/api/public/models": {
    GET: {
      query: ModelListParams;
      response: PaginatedResponse<ModelDetailDto>;
    };
  };
  "/api/public/models/:slug": { GET: { response: ModelDetailDto | null } };
  "/api/public/docs-tree": { GET: { response: DocNavNode[] } };
  "/api/public/docs/:slug": { GET: { response: DocPageDto | null } };
  "/api/public/contact-sales": {
    POST: {
      body: ContactSalesRequest;
      response: { ok: true };
    };
  };
};

export type ClientApiContract = {
  "/api/dashboard/overview": { GET: { response: ClientWorkspaceDto } };
  "/api/playground/chat": {
    POST: {
      body: PlaygroundChatRequest;
      response: PlaygroundResponseDto;
    };
  };
  "/api/api-keys": {
    GET: { response: ApiKeyDto[] };
    POST: {
      body: CreateApiKeyRequest;
      response: ApiKeyDto;
    };
  };
  "/api/api-keys/:id/revoke": { PATCH: { response: ApiKeyDto } };
  "/api/credits/balance": { GET: { response: ClientWorkspaceDto["wallet"] } };
  "/api/billing/transactions": { GET: { response: ClientWorkspaceDto["billing"] } };
  "/api/usage/summary": {
    GET: {
      query: StandardListParams;
      response: {
        points: ClientWorkspaceDto["usagePoints"];
        breakdown: ClientWorkspaceDto["usageBreakdown"];
      };
    };
  };
  "/api/logs": {
    GET: {
      query: StandardListParams;
      response: ClientWorkspaceDto["logs"];
    };
  };
  "/api/presets": {
    GET: { response: ClientWorkspaceDto["presets"] };
    POST: {
      body: CreatePresetRequest;
      response: ClientWorkspaceDto["presets"][number];
    };
  };
  "/api/presets/:id": {
    PATCH: {
      body: UpdatePresetRequest;
      response: ClientWorkspaceDto["presets"][number];
    };
    DELETE: { response: { ok: true; id: string } };
  };
  "/api/settings/routing-policy": {
    GET: { response: ClientWorkspaceDto["routingPolicy"] };
    PATCH: {
      body: UpdateRoutingPolicyRequest;
      response: ClientWorkspaceDto["routingPolicy"];
    };
  };
  "/api/settings/routing-policy/apply": {
    POST: { response: ClientWorkspaceDto["routingPolicy"] };
  };
  "/api/settings/privacy": {
    GET: { response: PrivacySettingsDto };
    PATCH: {
      body: UpdatePrivacySettingsRequest;
      response: PrivacySettingsDto;
    };
  };
};

export type AdminApiContract = {
  "/api/admin/overview": { GET: { response: AdminWorkspaceDto } };
  "/api/admin/users": {
    GET: {
      query: StandardListParams;
      response: AdminWorkspaceDto["users"];
    };
  };
  "/api/admin/organizations": {
    GET: {
      query: StandardListParams;
      response: AdminWorkspaceDto["organizations"];
    };
  };
  "/api/admin/providers": { GET: { response: AdminWorkspaceDto["providers"] } };
  "/api/admin/providers/:id": {
    PATCH: {
      body: UpdateProviderRequest;
      response: ProviderAdminDto;
    };
  };
  "/api/admin/models": { GET: { response: AdminWorkspaceDto["models"] } };
  "/api/admin/pricing": { GET: { response: AdminWorkspaceDto["pricing"] } };
  "/api/admin/requests": {
    GET: {
      query: StandardListParams;
      response: AdminWorkspaceDto["requests"];
    };
  };
  "/api/admin/audit-logs": {
    GET: {
      query: StandardListParams;
      response: AdminWorkspaceDto["auditLogs"];
    };
  };
  "/api/admin/content": { GET: { response: AdminWorkspaceDto["content"] } };
  "/api/admin/content/:id": {
    PATCH: {
      body: UpdateContentRequest;
      response: ContentSectionDto;
    };
  };
  "/api/admin/announcements": {
    GET: { response: AdminWorkspaceDto["announcements"] };
    POST: {
      body: CreateAnnouncementRequest;
      response: Announcement;
    };
  };
  "/api/admin/announcements/:id": {
    PATCH: {
      body: UpdateAnnouncementRequest;
      response: Announcement;
    };
  };
  "/api/admin/feature-flags": { GET: { response: AdminWorkspaceDto["featureFlags"] } };
  "/api/admin/feature-flags/:id": {
    PATCH: {
      body: UpdateFeatureFlagRequest;
      response: FeatureFlagDto;
    };
  };
};
