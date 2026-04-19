import type { ContentSectionDto, UpdateContentRequest } from "@openroute/types";

export interface ContentService {
  listContent(): Promise<ContentSectionDto[]>;
  updateContent(id: string, input: UpdateContentRequest): Promise<ContentSectionDto>;
}
