import type { RoutingPolicyDto, UpdateRoutingPolicyRequest } from "@openroute/types";

export interface RoutingService {
  getRoutingPolicy(): Promise<RoutingPolicyDto>;
  updateRoutingPolicy(input: UpdateRoutingPolicyRequest): Promise<RoutingPolicyDto>;
  applyRoutingPolicy(): Promise<RoutingPolicyDto>;
}

export function normalizeRoutingPayload(payload: RoutingPolicyDto) {
  return payload;
}
