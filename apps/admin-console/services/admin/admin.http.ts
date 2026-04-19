import { apiClient } from "@openroute/api-client";
import type { AdminWorkspaceDto } from "@openroute/types";

import type { AdminService } from "./admin.service";
import { normalizeAdminWorkspacePayload } from "./admin.service";

export const adminHttpService: AdminService = {
  async getWorkspace() {
    const response = await apiClient.get<AdminWorkspaceDto>("/api/admin/overview");
    return normalizeAdminWorkspacePayload(response);
  }
};
