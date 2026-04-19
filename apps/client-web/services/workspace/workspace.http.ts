import { apiClient } from "@openroute/api-client";
import type { ClientWorkspaceDto, PlaygroundResponseDto } from "@openroute/types";

import type { WorkspaceService } from "./workspace.service";
import { normalizePlaygroundPayload, normalizeWorkspacePayload } from "./workspace.service";

export const workspaceHttpService: WorkspaceService = {
  async getWorkspace() {
    const response = await apiClient.get<ClientWorkspaceDto>("/api/dashboard/overview");
    return normalizeWorkspacePayload(response);
  },
  async sendPlaygroundMessage(input) {
    const { signal, ...payload } = input;
    const response = await apiClient.post<PlaygroundResponseDto>("/api/playground/chat", payload, { signal });
    return normalizePlaygroundPayload(response);
  }
};
