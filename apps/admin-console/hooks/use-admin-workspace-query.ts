"use client";

import { useQuery } from "@tanstack/react-query";

import { adminService } from "@/services/admin";

export function useAdminWorkspaceQuery() {
  return useQuery({
    queryKey: ["admin-workspace"],
    queryFn: () => adminService.getWorkspace()
  });
}
