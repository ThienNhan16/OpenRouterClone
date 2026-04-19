export type AppError = {
  code: string;
  message: string;
  details?: unknown;
};

export type PaginatedResponse<T> = {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
};

export type NavItem = {
  href: string;
  label: string;
  description?: string;
  badge?: string;
  allowedRoles?: readonly string[];
};

export type StatusTone = "neutral" | "success" | "warning" | "danger" | "info";
export type ProviderStatus = "active" | "degraded" | "down";
export type UserStatus = "active" | "invited" | "suspended";

export type PublicStats = {
  totalRequests: string;
  modelsOnline: string;
  providersConnected: string;
  averageLatency: string;
};

export type PricingPlan = {
  id: string;
  name: string;
  priceLabel: string;
  subtitle: string;
  highlights: string[];
  ctaLabel: string;
  featured?: boolean;
};

export type Announcement = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
};

export type UseCaseCard = {
  id: string;
  title: string;
  summary: string;
  metric: string;
};

export type FeaturedApp = {
  id: string;
  name: string;
  category: string;
  summary: string;
  route: string;
  maker?: string;
  url?: string;
  tokens?: string;
  tags?: string[];
  percentChange?: string;
};

export type ModelCardDto = {
  id: string;
  slug: string;
  name: string;
  lab: string;
  modality: "text" | "image" | "audio" | "multimodal";
  contextLength: number;
  inputPrice: number;
  outputPrice: number;
  latencyTier: "fast" | "balanced" | "deep";
  tags: string[];
  featured?: boolean;
  isNew?: boolean;
  weeklyTokens?: string;
  weeklyTrend?: string;
  summary: string;
  createdAt?: string;
};

export type ModelProviderDto = {
  id: string;
  providerName: string;
  region: string;
  health: ProviderStatus;
  supportsZdr: boolean;
  avgLatencyMs: number;
};

export type ModelDetailDto = ModelCardDto & {
  overview: string;
  strengths: string[];
  tradeoffs: string[];
  bestFor: string[];
  examples: {
    title: string;
    prompt: string;
    output: string;
  }[];
  providers: ModelProviderDto[];
  relatedModelSlugs: string[];
  homepageUrl?: string;
  paperUrl?: string;
  licenseUrl?: string;
  license?: string;
  imagePrice?: number;
  audioPrice?: number;
  warnings?: string[];
};

export type ModelListParams = {
  page?: number;
  page_size?: number;
  search?: string;
  modality?: string;
  sort_by?: "name" | "price" | "context_length" | "newest" | "popularity" | "weekly" | "throughput" | "latency";
  sort_order?: "asc" | "desc";
  featured?: boolean;
};

export type RankingRow = {
  id: string;
  name: string;
  category: string;
  score: number;
  change: string;
};

export type RankingsModelEntry = {
  id: string;
  slug: string;
  name: string;
  lab: string;
  tokens: string;
  percentChange: string;
};

export type RankingsAppEntry = {
  id: string;
  name: string;
  description: string;
  tokens: string;
};

export type MarketShareEntry = {
  lab: string;
  percentage: number;
};

export type RankingsPageDto = {
  modelLeaderboard: RankingsModelEntry[];
  marketShare: MarketShareEntry[];
  categories: string[];
  topApps: RankingsAppEntry[];
};

export type DocNavNode = {
  title: string;
  slug: string[];
  children?: DocNavNode[];
};

export type DocPageDto = {
  slug: string[];
  title: string;
  summary: string;
  tableOfContents: { id: string; label: string }[];
  sections: {
    id: string;
    title: string;
    body: string[];
    code?: {
      language: string;
      label: string;
      value: string;
    };
  }[];
};

export type DashboardMetric = {
  label: string;
  value: string;
  trend: string;
  tone?: StatusTone;
};

export type DashboardOverviewDto = {
  metrics: DashboardMetric[];
  topModels: { name: string; requests: number; cost: number }[];
  recentLogs: RequestLogSummaryDto[];
  notices: Announcement[];
};

export type ApiKeyDto = {
  id: string;
  label: string;
  keyPrefix: string;
  scopes: string[];
  monthlyLimit: number;
  dailyLimit: number;
  rpmLimit: number;
  status: "active" | "revoked" | "draft";
  expiresAt: string | null;
  lastUsedAt: string | null;
};

export type WalletBalanceDto = {
  availableCredits: number;
  reservedCredits: number;
  monthlySpend: number;
  nextInvoiceDate: string;
};

export type BillingRecordDto = {
  id: string;
  type: "top-up" | "invoice" | "refund";
  amount: number;
  status: "paid" | "pending" | "failed";
  createdAt: string;
  reference: string;
};

export type UsagePointDto = {
  date: string;
  requests: number;
  cost: number;
  latencyMs: number;
};

export type UsageBreakdownDto = {
  id: string;
  dimension: string;
  requests: number;
  tokens: number;
  cost: number;
  errorRate: number;
};

export type RequestLogSummaryDto = {
  id: string;
  requestId: string;
  modelSlug: string;
  providerSlug: string;
  status: "success" | "partial" | "failed";
  costUsd: number;
  latencyMs: number;
  createdAt: string;
};

export type RequestLogDetailDto = RequestLogSummaryDto & {
  inputTokens: number;
  outputTokens: number;
  metadata: Record<string, string>;
  trace: string[];
  redactionApplied: boolean;
};

export type PresetDto = {
  id: string;
  name: string;
  version: number;
  visibility: "personal" | "org";
  summary: string;
  tags: string[];
  instructions: string;
  defaultModel: string;
  routeHint: string;
};

export type RoutingPolicyDto = {
  id: string;
  name: string;
  primaryStrategy: string;
  fallbackEnabled: boolean;
  ordering: string[];
  privacyMode: boolean;
  zdrOnly: boolean;
  notes: string;
  updatedAt: string;
  appliedAt: string | null;
};

export type TeamMemberDto = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: UserStatus;
  lastActive: string;
};

export type PrivacySettingsDto = {
  promptLogging: boolean;
  retentionWindow: string;
  privacyMode: boolean;
  allowedProviders: string[];
  blockedRegions: string[];
};

export type WebhookDto = {
  id: string;
  label: string;
  url: string;
  eventCount: number;
  status: "active" | "paused";
};

export type PlaygroundResponseDto = {
  requestId: string;
  content: string;
  provider: string;
  model: string;
  latencyMs: number;
  costUsd: number;
  codeSnippet: string;
  segments: string[];
};

export type AdminOverviewDto = {
  metrics: DashboardMetric[];
  topProviders: { name: string; requests: number; health: ProviderStatus }[];
  topModels: { name: string; requests: number; errorRate: number }[];
  incidents: IncidentDto[];
};

export type AdminUserDto = {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
  creditBalance: number;
  organizations: string[];
  lastActivity: string;
};

export type OrganizationDto = {
  id: string;
  name: string;
  plan: string;
  members: number;
  credits: number;
  policies: string[];
  status: "healthy" | "review" | "restricted";
};

export type RoleMatrixDto = {
  id: string;
  role: string;
  scopes: string[];
  description: string;
};

export type ProviderAdminDto = {
  id: string;
  slug: string;
  name: string;
  status: ProviderStatus;
  regions: string[];
  supportsZdr: boolean;
  loggingMode: string;
  healthScore: number;
};

export type AdminModelDto = {
  id: string;
  slug: string;
  name: string;
  visibility: "public" | "private";
  status: "active" | "deprecated" | "draft";
  modality: string;
  contextLength: number;
};

export type ModelMappingDto = {
  id: string;
  canonicalModel: string;
  providerEndpoint: string;
  priority: number;
  fallbackEligible: boolean;
  rollout: string;
};

export type PricingRuleDto = {
  id: string;
  model: string;
  provider: string;
  inputPrice: number;
  outputPrice: number;
  effectiveFrom: string;
  markupRule: string;
};

export type CreditAdjustmentDto = {
  id: string;
  owner: string;
  amount: number;
  reason: string;
  createdAt: string;
  riskFlag?: string;
};

export type PaymentRecordDto = {
  id: string;
  owner: string;
  amount: number;
  method: string;
  status: "paid" | "failed" | "refunded";
  createdAt: string;
};

export type IncidentDto = {
  id: string;
  title: string;
  severity: "low" | "medium" | "high";
  affected: string[];
  status: "monitoring" | "investigating" | "resolved";
  updatedAt: string;
};

export type AuditLogDto = {
  id: string;
  actor: string;
  action: string;
  object: string;
  createdAt: string;
  outcome: "success" | "blocked";
};

export type ContentSectionDto = {
  id: string;
  surface: string;
  title: string;
  body: string;
  seoTitle: string;
  seoDescription: string;
  status: "published" | "draft";
  updatedAt: string;
};

export type FeatureFlagDto = {
  id: string;
  key: string;
  environment: string;
  state: "on" | "off";
  rollout: string;
};

export type AdminSettingsDto = {
  environment: string;
  auditRetentionDays: number;
  supportRouting: string;
  maintenanceWindow: string;
};

export type HomePageDto = {
  stats: PublicStats;
  featuredModels: ModelCardDto[];
  useCases: UseCaseCard[];
  featuredApps: FeaturedApp[];
  announcements: Announcement[];
};

export type PricingPageDto = {
  plans: PricingPlan[];
  matrix: {
    feature: string;
    values: string[];
  }[];
  faqs: {
    category?: string;
    question: string;
    answer: string;
  }[];
};

export type EnterprisePageDto = {
  pillars: {
    title: string;
    summary: string;
    bullets: string[];
  }[];
  benefits: {
    title: string;
    summary: string;
  }[];
};

export type AppCategory = {
  title: string;
  slug: string;
  entries: FeaturedApp[];
};

export type AppsPageDto = {
  entries: FeaturedApp[];
  trending: FeaturedApp[];
  categories: AppCategory[];
};

export type ClientWorkspaceDto = {
  overview: DashboardOverviewDto;
  apiKeys: ApiKeyDto[];
  wallet: WalletBalanceDto;
  billing: BillingRecordDto[];
  usagePoints: UsagePointDto[];
  usageBreakdown: UsageBreakdownDto[];
  logs: RequestLogDetailDto[];
  presets: PresetDto[];
  routingPolicy: RoutingPolicyDto;
  team: TeamMemberDto[];
  privacy: PrivacySettingsDto;
  webhooks: WebhookDto[];
};

export type AdminWorkspaceDto = {
  overview: AdminOverviewDto;
  users: AdminUserDto[];
  organizations: OrganizationDto[];
  roles: RoleMatrixDto[];
  providers: ProviderAdminDto[];
  models: AdminModelDto[];
  modelMappings: ModelMappingDto[];
  pricing: PricingRuleDto[];
  credits: CreditAdjustmentDto[];
  payments: PaymentRecordDto[];
  requests: RequestLogDetailDto[];
  incidents: IncidentDto[];
  auditLogs: AuditLogDto[];
  content: ContentSectionDto[];
  announcements: Announcement[];
  featureFlags: FeatureFlagDto[];
  settings: AdminSettingsDto;
};

export * from "./contracts";
export * from "./roles";
