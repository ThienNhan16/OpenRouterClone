import type { AdminWorkspaceDto } from "@openroute/types";

export interface AdminService {
  getWorkspace(): Promise<AdminWorkspaceDto>;
}

export function normalizeAdminWorkspacePayload(payload: AdminWorkspaceDto) {
  return payload;
}
