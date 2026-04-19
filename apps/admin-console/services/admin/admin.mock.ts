import { simulateLatency } from "@openroute/api-client";
import type { AdminWorkspaceDto } from "@openroute/types";

import type { AdminService } from "./admin.service";

export function createAdminWorkspaceFixture(): AdminWorkspaceDto {
  return {
    overview: {
      metrics: [
        { label: "Total requests", value: "148.2M", trend: "+6.4% WoW", tone: "info" },
        { label: "Revenue booked", value: "$182.4k", trend: "+9.1% MoM", tone: "success" },
        { label: "Success rate", value: "99.12%", trend: "+0.3 pts vs last week", tone: "success" },
        { label: "Active orgs", value: "412", trend: "+18 net new", tone: "info" }
      ],
      topProviders: [
        { name: "Nimbus Cloud", requests: 61200000, health: "active" },
        { name: "Orbit Inference", requests: 48400000, health: "degraded" },
        { name: "Tidal Compute", requests: 28600000, health: "active" }
      ],
      topModels: [
        { name: "Aurora Prose 1", requests: 42400000, errorRate: 0.6 },
        { name: "Atlas Code 2", requests: 29800000, errorRate: 0.8 },
        { name: "Ember Lite 1", requests: 24100000, errorRate: 0.4 }
      ],
      incidents: [
        {
          id: "inc_1",
          title: "Orbit EU latency regression",
          severity: "medium",
          affected: ["Orbit Inference", "Aurora Prose 1"],
          status: "monitoring",
          updatedAt: "2026-04-14T08:40:00.000Z"
        },
        {
          id: "inc_2",
          title: "Delayed webhook delivery on billing sync",
          severity: "low",
          affected: ["Billing webhooks"],
          status: "investigating",
          updatedAt: "2026-04-14T07:10:00.000Z"
        }
      ]
    },
    users: [
      {
        id: "usr_1",
        name: "Avery Chen",
        email: "avery@northbank.dev",
        status: "active",
        creditBalance: 2480,
        organizations: ["Northbank Labs", "Northbank Sandbox"],
        lastActivity: "2026-04-14T09:12:00.000Z"
      },
      {
        id: "usr_2",
        name: "Mina Patel",
        email: "mina@northbank.dev",
        status: "active",
        creditBalance: 920,
        organizations: ["Northbank Labs"],
        lastActivity: "2026-04-13T18:03:00.000Z"
      },
      {
        id: "usr_3",
        name: "Theo Price",
        email: "theo@northbank.dev",
        status: "suspended",
        creditBalance: 0,
        organizations: ["Northbank Sandbox"],
        lastActivity: "2026-04-08T12:00:00.000Z"
      }
    ],
    organizations: [
      {
        id: "org_1",
        name: "Northbank Labs",
        plan: "Enterprise",
        members: 18,
        credits: 2480,
        policies: ["privacy-mode", "provider-allowlist"],
        status: "healthy"
      },
      {
        id: "org_2",
        name: "OpenField Studio",
        plan: "Pay as you go",
        members: 7,
        credits: 540,
        policies: ["spend-cap"],
        status: "review"
      }
    ],
    roles: [
      { id: "role_1", role: "Support Admin", scopes: ["users.read", "requests.read"], description: "Investigate customer issues safely." },
      { id: "role_2", role: "Ops Admin", scopes: ["providers.write", "models.write", "incidents.write"], description: "Operate routing, providers, and incidents." },
      { id: "role_3", role: "Finance Admin", scopes: ["billing.read", "credits.write"], description: "Handle credits, payments, and billing adjustments." },
      { id: "role_4", role: "Super Admin", scopes: ["*"], description: "Full platform control with audit responsibility." }
    ],
    providers: [
      {
        id: "prov_1",
        slug: "nimbus",
        name: "Nimbus Cloud",
        status: "active",
        regions: ["us-east-1", "eu-central-1"],
        supportsZdr: true,
        loggingMode: "metadata-only",
        healthScore: 98
      },
      {
        id: "prov_2",
        slug: "orbit",
        name: "Orbit Inference",
        status: "degraded",
        regions: ["us-west-2", "eu-west-1"],
        supportsZdr: true,
        loggingMode: "standard",
        healthScore: 84
      },
      {
        id: "prov_3",
        slug: "tidal",
        name: "Tidal Compute",
        status: "active",
        regions: ["us-east-2", "ap-southeast-1"],
        supportsZdr: true,
        loggingMode: "metadata-only",
        healthScore: 95
      }
    ],
    models: [
      { id: "am_1", slug: "aurora-prose-1", name: "Aurora Prose 1", visibility: "public", status: "active", modality: "text", contextLength: 256000 },
      { id: "am_2", slug: "atlas-code-2", name: "Atlas Code 2", visibility: "public", status: "active", modality: "text", contextLength: 192000 },
      { id: "am_3", slug: "vector-vision-2", name: "Vector Vision 2", visibility: "public", status: "active", modality: "image", contextLength: 48000 },
      { id: "am_4", slug: "ember-lite-1", name: "Ember Lite 1", visibility: "public", status: "draft", modality: "text", contextLength: 64000 }
    ],
    modelMappings: [
      { id: "map_1", canonicalModel: "Aurora Prose 1", providerEndpoint: "Nimbus /responses", priority: 1, fallbackEligible: true, rollout: "100%" },
      { id: "map_2", canonicalModel: "Aurora Prose 1", providerEndpoint: "Orbit /responses", priority: 2, fallbackEligible: true, rollout: "60%" },
      { id: "map_3", canonicalModel: "Atlas Code 2", providerEndpoint: "Orbit /responses", priority: 1, fallbackEligible: false, rollout: "100%" }
    ],
    pricing: [
      { id: "price_1", model: "Aurora Prose 1", provider: "Nimbus Cloud", inputPrice: 0.0000019, outputPrice: 0.0000075, effectiveFrom: "2026-04-01", markupRule: "standard" },
      { id: "price_2", model: "Atlas Code 2", provider: "Orbit Inference", inputPrice: 0.0000026, outputPrice: 0.0000089, effectiveFrom: "2026-04-01", markupRule: "enterprise uplift" }
    ],
    credits: [
      { id: "cred_1", owner: "Northbank Labs", amount: 1200, reason: "Manual top-up adjustment", createdAt: "2026-04-12T08:00:00.000Z" },
      { id: "cred_2", owner: "OpenField Studio", amount: -120, reason: "Chargeback hold", createdAt: "2026-04-11T10:14:00.000Z", riskFlag: "Review account history" }
    ],
    payments: [
      { id: "pay_1", owner: "Northbank Labs", amount: 5000, method: "Wire transfer", status: "paid", createdAt: "2026-04-01T09:00:00.000Z" },
      { id: "pay_2", owner: "OpenField Studio", amount: 420, method: "Card", status: "failed", createdAt: "2026-04-13T17:42:00.000Z" }
    ],
    requests: [
      {
        id: "req_admin_1",
        requestId: "req_A1",
        modelSlug: "aurora-prose-1",
        providerSlug: "nimbus",
        status: "success",
        costUsd: 0.182,
        latencyMs: 712,
        createdAt: "2026-04-14T09:12:00.000Z",
        inputTokens: 1830,
        outputTokens: 820,
        metadata: { org: "Northbank Labs", apiKey: "prod", region: "us-east-1" },
        trace: ["Preflight policy passed", "Provider selected: Nimbus", "Stream completed"],
        redactionApplied: false
      },
      {
        id: "req_admin_2",
        requestId: "req_A2",
        modelSlug: "vector-vision-2",
        providerSlug: "orbit",
        status: "failed",
        costUsd: 0,
        latencyMs: 2420,
        createdAt: "2026-04-14T09:22:00.000Z",
        inputTokens: 0,
        outputTokens: 0,
        metadata: { org: "OpenField Studio", apiKey: "support", region: "eu-west-1" },
        trace: ["Image fetch timeout", "Retry exhausted", "Marked failed"],
        redactionApplied: true
      }
    ],
    incidents: [
      {
        id: "inc_1",
        title: "Orbit EU latency regression",
        severity: "medium",
        affected: ["Orbit Inference", "Aurora Prose 1"],
        status: "monitoring",
        updatedAt: "2026-04-14T08:40:00.000Z"
      },
      {
        id: "inc_3",
        title: "Delayed billing webhook delivery",
        severity: "low",
        affected: ["Billing sync"],
        status: "investigating",
        updatedAt: "2026-04-14T07:10:00.000Z"
      }
    ],
    auditLogs: [
      { id: "audit_1", actor: "ops@openroute.dev", action: "provider.update", object: "Orbit Inference", createdAt: "2026-04-14T08:45:00.000Z", outcome: "success" },
      { id: "audit_2", actor: "finance@openroute.dev", action: "credits.adjust", object: "OpenField Studio", createdAt: "2026-04-13T18:05:00.000Z", outcome: "success" },
      { id: "audit_3", actor: "support@openroute.dev", action: "feature_flag.update", object: "playground_stream_v2", createdAt: "2026-04-13T12:12:00.000Z", outcome: "blocked" }
    ],
    content: [
      { id: "cnt_1", surface: "Landing hero", title: "Unified AI routing with control", body: "OpenRoute gives you a single API to access 300+ LLMs from 60+ providers with built-in routing, fallbacks, and cost controls.", seoTitle: "OpenRoute — The Unified Interface For LLMs", seoDescription: "Access 300+ AI models through a single unified API with smart routing, cost management, and privacy controls.", status: "published", updatedAt: "2026-04-12T08:00:00.000Z" },
      { id: "cnt_2", surface: "Pricing FAQ", title: "Billing and credits guidance", body: "OpenRoute charges per token with no subscriptions. Add credits via card or wire, and view real-time usage.", seoTitle: "Pricing — OpenRoute", seoDescription: "Simple per-token pricing with no commitments. Pay only for what you use.", status: "draft", updatedAt: "2026-04-10T11:30:00.000Z" },
      { id: "cnt_3", surface: "Enterprise page", title: "Enterprise-grade AI infrastructure", body: "Dedicated capacity, SOC 2 compliance, SSO, and custom SLAs for organizations running mission-critical AI workloads.", seoTitle: "Enterprise — OpenRoute", seoDescription: "Enterprise AI infrastructure with dedicated capacity, compliance, and custom SLAs.", status: "published", updatedAt: "2026-04-08T14:00:00.000Z" },
      { id: "cnt_4", surface: "Value propositions", title: "Why teams choose OpenRoute", body: "One API for every model. Smart routing picks the fastest, cheapest, or most reliable provider. Full privacy and compliance controls.", seoTitle: "Why OpenRoute", seoDescription: "Smart routing, unified API, privacy controls — why teams choose OpenRoute.", status: "published", updatedAt: "2026-04-06T09:15:00.000Z" },
      { id: "cnt_5", surface: "Announcements banner", title: "Video generation is live", body: "Video generation is now available alongside text, image, audio, and embedding models via the same unified API.", seoTitle: "Announcements — OpenRoute", seoDescription: "Latest product updates and platform improvements.", status: "published", updatedAt: "2026-04-15T10:00:00.000Z" }
    ],
    announcements: [
      { id: "admin_ann_1", slug: "provider-health-thresholds", title: "Provider health thresholds tuned for Orbit", summary: "Tighter cutover at 1.5s p95 latency.", category: "Ops", publishedAt: "2026-04-14T08:00:00.000Z" },
      { id: "admin_ann_2", slug: "billing-export-markup", title: "Billing export now includes markup rule", summary: "Finance can reconcile provider markup without manual joins.", category: "Finance", publishedAt: "2026-04-11T09:00:00.000Z" }
    ],
    featureFlags: [
      { id: "flag_1", key: "playground_stream_v2", environment: "production", state: "on", rollout: "25% orgs" },
      { id: "flag_2", key: "enterprise_privacy_guard", environment: "staging", state: "off", rollout: "internal only" }
    ],
    settings: {
      environment: "production",
      auditRetentionDays: 180,
      supportRouting: "follow-the-sun",
      maintenanceWindow: "Saturdays 02:00 UTC"
    }
  };
}

export const adminMockService: AdminService = {
  async getWorkspace() {
    await simulateLatency(220);
    return createAdminWorkspaceFixture();
  }
};
