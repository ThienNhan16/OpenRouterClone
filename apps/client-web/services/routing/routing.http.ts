import { apiClient } from "@openroute/api-client";
import type { RoutingPolicyDto, UpdateRoutingPolicyRequest } from "@openroute/types";

import type { RoutingService } from "./routing.service";
import { normalizeRoutingPayload } from "./routing.service";

export const routingHttpService: RoutingService = {
  async getRoutingPolicy() {
    const response = await apiClient.get<RoutingPolicyDto>("/api/settings/routing-policy");
    return normalizeRoutingPayload(response);
  },
  async updateRoutingPolicy(input: UpdateRoutingPolicyRequest) {
    const response = await apiClient.patch<RoutingPolicyDto>("/api/settings/routing-policy", input);
    return normalizeRoutingPayload(response);
  },
  async applyRoutingPolicy() {
    const response = await apiClient.post<RoutingPolicyDto>("/api/settings/routing-policy/apply");
    return normalizeRoutingPayload(response);
  }
};
