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

export interface PublicService {
  getHomePage(): Promise<HomePageDto>;
  getPricingPage(): Promise<PricingPageDto>;
  getEnterprisePage(): Promise<EnterprisePageDto>;
  getAppsPage(): Promise<AppsPageDto>;
  getRankings(): Promise<RankingRow[]>;
  getRankingsPage(): Promise<RankingsPageDto>;
  getAnnouncements(): Promise<Announcement[]>;
  listModels(params: ModelListParams): Promise<PaginatedResponse<ModelDetailDto>>;
  getModelBySlug(slug: string): Promise<ModelDetailDto | null>;
  getDocTree(): Promise<DocNavNode[]>;
  getDocPage(slug: string[]): Promise<DocPageDto | null>;
}

export function normalizeModelListResponse(payload: PaginatedResponse<ModelDetailDto>) {
  return payload;
}

export function normalizeModelDetail(payload: ModelDetailDto | null) {
  return payload;
}

export function normalizeDocPage(payload: DocPageDto | null) {
  return payload;
}
