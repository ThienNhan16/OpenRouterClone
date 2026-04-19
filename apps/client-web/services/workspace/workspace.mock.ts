import { simulateLatency } from "@openroute/api-client";
import type { ClientWorkspaceDto, PlaygroundResponseDto } from "@openroute/types";

import type { WorkspaceService } from "./workspace.service";

export function createWorkspaceFixture(): ClientWorkspaceDto {
  return {
    overview: {
      metrics: [
        { label: "Credit balance", value: "$2,480", trend: "+$440 this week", tone: "success" },
        { label: "Requests today", value: "38,240", trend: "+12.4% vs yesterday", tone: "info" },
        { label: "Monthly cost", value: "$4,912", trend: "Tracking 8% under budget", tone: "success" },
        { label: "Error rate", value: "0.82%", trend: "-0.15 pts vs last week", tone: "success" }
      ],
      topModels: [
        { name: "Aurora Prose 1", requests: 18240, cost: 1420 },
        { name: "Atlas Code 2", requests: 10320, cost: 1288 },
        { name: "Ember Lite 1", requests: 8380, cost: 360 }
      ],
      recentLogs: [
        {
          id: "log_1",
          requestId: "req_86FJ12",
          modelSlug: "atlas-code-2",
          providerSlug: "orbit",
          status: "success",
          costUsd: 0.182,
          latencyMs: 712,
          createdAt: "2026-04-14T09:12:00.000Z"
        },
        {
          id: "log_2",
          requestId: "req_86FJ18",
          modelSlug: "aurora-prose-1",
          providerSlug: "nimbus",
          status: "partial",
          costUsd: 0.094,
          latencyMs: 1280,
          createdAt: "2026-04-14T09:20:00.000Z"
        },
        {
          id: "log_3",
          requestId: "req_86FJ29",
          modelSlug: "vector-vision-2",
          providerSlug: "nimbus",
          status: "failed",
          costUsd: 0,
          latencyMs: 2410,
          createdAt: "2026-04-14T09:44:00.000Z"
        }
      ],
      notices: [
        {
          id: "notice_1",
          slug: "orbit-inference-latency",
          title: "Orbit Inference latency is elevated in eu-west-1",
          summary: "Switch critical workloads to Nimbus US lanes until the provider health score recovers.",
          category: "Operational",
          publishedAt: "2026-04-14T08:20:00.000Z"
        }
      ]
    },
    apiKeys: [
      {
        id: "key_1",
        label: "Production API",
        keyPrefix: "or_live_prod",
        scopes: ["responses.create", "responses.stream"],
        monthlyLimit: 5000,
        dailyLimit: 350,
        rpmLimit: 120,
        status: "active",
        expiresAt: null,
        lastUsedAt: "2026-04-14T09:44:00.000Z"
      },
      {
        id: "key_2",
        label: "Staging Agent",
        keyPrefix: "or_live_stg",
        scopes: ["responses.create"],
        monthlyLimit: 1200,
        dailyLimit: 80,
        rpmLimit: 40,
        status: "active",
        expiresAt: "2026-06-01T00:00:00.000Z",
        lastUsedAt: "2026-04-13T15:18:00.000Z"
      },
      {
        id: "key_3",
        label: "Deprecated QA key",
        keyPrefix: "or_live_old",
        scopes: ["responses.create"],
        monthlyLimit: 200,
        dailyLimit: 20,
        rpmLimit: 10,
        status: "revoked",
        expiresAt: "2026-03-30T00:00:00.000Z",
        lastUsedAt: "2026-03-27T13:41:00.000Z"
      }
    ],
    wallet: {
      availableCredits: 2480,
      reservedCredits: 210,
      monthlySpend: 4912,
      nextInvoiceDate: "2026-04-30T00:00:00.000Z"
    },
    billing: [
      {
        id: "bill_1",
        type: "top-up",
        amount: 1500,
        status: "paid",
        createdAt: "2026-04-01T08:00:00.000Z",
        reference: "Top-up order #9042"
      },
      {
        id: "bill_2",
        type: "invoice",
        amount: 3210,
        status: "pending",
        createdAt: "2026-04-11T08:00:00.000Z",
        reference: "Invoice INV-2026-0411"
      },
      {
        id: "bill_3",
        type: "refund",
        amount: 120,
        status: "paid",
        createdAt: "2026-04-12T08:00:00.000Z",
        reference: "Provider SLA credit"
      }
    ],
    usagePoints: [
      { date: "Apr 08", requests: 28100, cost: 312, latencyMs: 905 },
      { date: "Apr 09", requests: 29640, cost: 344, latencyMs: 880 },
      { date: "Apr 10", requests: 30120, cost: 356, latencyMs: 874 },
      { date: "Apr 11", requests: 28770, cost: 330, latencyMs: 840 },
      { date: "Apr 12", requests: 32490, cost: 378, latencyMs: 820 },
      { date: "Apr 13", requests: 34910, cost: 404, latencyMs: 798 },
      { date: "Apr 14", requests: 38240, cost: 442, latencyMs: 812 }
    ],
    usageBreakdown: [
      { id: "ub_1", dimension: "Aurora Prose 1", requests: 18240, tokens: 14200000, cost: 1420, errorRate: 0.7 },
      { id: "ub_2", dimension: "Atlas Code 2", requests: 10320, tokens: 9680000, cost: 1288, errorRate: 0.9 },
      { id: "ub_3", dimension: "Ember Lite 1", requests: 8380, tokens: 16040000, cost: 360, errorRate: 0.4 }
    ],
    logs: [
      {
        id: "log_1",
        requestId: "req_86FJ12",
        modelSlug: "atlas-code-2",
        providerSlug: "orbit",
        status: "success",
        costUsd: 0.182,
        latencyMs: 712,
        createdAt: "2026-04-14T09:12:00.000Z",
        inputTokens: 1830,
        outputTokens: 820,
        metadata: {
          apiKey: "Production API",
          route: "code-primary",
          environment: "production"
        },
        trace: ["Preflight policy check passed", "Provider selected: Orbit Inference", "Streaming completed"],
        redactionApplied: false
      },
      {
        id: "log_2",
        requestId: "req_86FJ18",
        modelSlug: "aurora-prose-1",
        providerSlug: "nimbus",
        status: "partial",
        costUsd: 0.094,
        latencyMs: 1280,
        createdAt: "2026-04-14T09:20:00.000Z",
        inputTokens: 1220,
        outputTokens: 410,
        metadata: {
          apiKey: "Production API",
          route: "reasoning-safe",
          environment: "production"
        },
        trace: ["First token delayed", "Fallback remained disabled", "Completion truncated by max tokens"],
        redactionApplied: true
      },
      {
        id: "log_3",
        requestId: "req_86FJ29",
        modelSlug: "vector-vision-2",
        providerSlug: "nimbus",
        status: "failed",
        costUsd: 0,
        latencyMs: 2410,
        createdAt: "2026-04-14T09:44:00.000Z",
        inputTokens: 0,
        outputTokens: 0,
        metadata: {
          apiKey: "Staging Agent",
          route: "vision-review",
          environment: "staging"
        },
        trace: ["Image fetch timeout", "Provider lane retried once", "Request marked failed"],
        redactionApplied: false
      }
    ],
    presets: [
      {
        id: "preset_1",
        name: "Incident triage",
        version: 4,
        visibility: "org",
        summary: "Reasoning-heavy preset with strict provider allow list and short response format.",
        tags: ["ops", "reasoning"],
        instructions: "Summarize the incident, list blast radius, and recommend the safest next routing step in bullets.",
        defaultModel: "aurora-prose-1",
        routeHint: "reasoning-safe"
      },
      {
        id: "preset_2",
        name: "Release QA summary",
        version: 2,
        visibility: "personal",
        summary: "Screenshots + transcript summarization for QA standups.",
        tags: ["qa", "vision"],
        instructions: "Compare the current release notes against failing test logs and draft a concise QA standup update.",
        defaultModel: "vector-vision-2",
        routeHint: "vision-review"
      }
    ],
    routingPolicy: {
      id: "route_1",
      name: "Production safe route",
      primaryStrategy: "Latency-aware with price fallback",
      fallbackEnabled: true,
      ordering: ["Aurora Prose 1 via Nimbus", "Atlas Code 2 via Orbit", "Ember Lite 1 via Tidal"],
      privacyMode: true,
      zdrOnly: false,
      notes: "Critical workloads stay on ZDR-capable providers when request scope includes account data.",
      updatedAt: "2026-04-14T08:15:00.000Z",
      appliedAt: "2026-04-14T08:20:00.000Z"
    },
    team: [
      {
        id: "member_1",
        name: "Avery Chen",
        email: "avery@northbank.dev",
        role: "Org Admin",
        status: "active",
        lastActive: "2026-04-14T08:32:00.000Z"
      },
      {
        id: "member_2",
        name: "Mina Patel",
        email: "mina@northbank.dev",
        role: "Billing Admin",
        status: "active",
        lastActive: "2026-04-13T21:12:00.000Z"
      },
      {
        id: "member_3",
        name: "Theo Price",
        email: "theo@northbank.dev",
        role: "Member",
        status: "invited",
        lastActive: "2026-04-12T16:08:00.000Z"
      }
    ],
    privacy: {
      promptLogging: false,
      retentionWindow: "7 days metadata only",
      privacyMode: true,
      allowedProviders: ["Nimbus Cloud", "Orbit Inference"],
      blockedRegions: ["cn-north-1"]
    },
    webhooks: [
      {
        id: "webhook_1",
        label: "Ops Slack relay",
        url: "https://hooks.slack.com/services/demo/ops",
        eventCount: 4,
        status: "active"
      },
      {
        id: "webhook_2",
        label: "Billing sync",
        url: "https://events.northbank.dev/billing",
        eventCount: 2,
        status: "paused"
      }
    ]
  };
}

export const workspaceMockService: WorkspaceService = {
  async getWorkspace() {
    await simulateLatency(240);
    return createWorkspaceFixture();
  },
  async sendPlaygroundMessage(input) {
    await simulateLatency(900);

    const response: PlaygroundResponseDto = {
      requestId: "req_preview_4287",
      provider: input.model === "ember-lite-1" ? "Tidal Compute" : "Nimbus Cloud",
      model: input.model,
      latencyMs: input.model === "ember-lite-1" ? 420 : 860,
      costUsd: input.model === "ember-lite-1" ? 0.021 : 0.094,
      content:
        "Routing summary: keep the premium lane for high-risk tasks, then fall back to the budget lane when latency or health thresholds are exceeded.",
      codeSnippet:
        "await gateway.responses.create({\n  model: 'aurora-prose-1',\n  input: 'Summarize routing posture for this incident.',\n  route: { fallback: ['ember-lite-1'] }\n})",
      segments: [
        "Routing summary: keep the premium lane for high-risk tasks, ",
        "then fall back to the budget lane ",
        "when latency or health thresholds are exceeded."
      ]
    };

    return response;
  }
};
