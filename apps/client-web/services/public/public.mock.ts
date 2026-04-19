import { simulateLatency } from "@openroute/api-client";
import type {
  Announcement,
  AppCategory,
  AppsPageDto,
  DocNavNode,
  DocPageDto,
  EnterprisePageDto,
  FeaturedApp,
  HomePageDto,
  ModelDetailDto,
  ModelListParams,
  PaginatedResponse,
  PricingPageDto,
  RankingRow,
  RankingsPageDto
} from "@openroute/types";

import type { PublicService } from "./public.service";

const announcements: Announcement[] = [
  {
    id: "ann_1",
    slug: "video-generation",
    title: "Announcing Video Generation",
    summary: "Video generation is now live on OpenRoute. One API gives you access to the top video models, right alongside your text, images, audio, embeddings, and reranker generations.",
    category: "Product",
    publishedAt: "2026-04-15T10:00:00.000Z"
  },
  {
    id: "ann_2",
    slug: "auto-exacto",
    title: "Auto Exacto: Adaptive Quality Routing, On by Default",
    summary: "OpenRoute now helps you use the tool-calling providers for new models automatically.",
    category: "Platform",
    publishedAt: "2026-03-12T08:30:00.000Z"
  },
  {
    id: "ann_3",
    slug: "february-release-spotlight",
    title: "February Release Spotlight",
    summary: "Benchmarks on model pages, a new free model router, and improved cost transparency between providers.",
    category: "Product",
    publishedAt: "2026-02-23T16:20:00.000Z"
  }
];

const models: ModelDetailDto[] = [
  {
    id: "mdl_claude_opus_47",
    slug: "anthropic/claude-opus-4.7",
    name: "Claude Opus 4.7",
    lab: "Anthropic",
    modality: "text",
    contextLength: 200_000,
    inputPrice: 0.000015,
    outputPrice: 0.000075,
    latencyTier: "deep",
    tags: ["reasoning", "agents", "function calling", "vision"],
    featured: true,
    isNew: true,
    weeklyTokens: "96.3B",
    weeklyTrend: "--",
    summary: "Anthropic's most capable model. Excels at complex analysis, nuanced content generation, and agentic tasks with vision.",
    createdAt: "2026-04-16T00:00:00.000Z",
    overview:
      "Claude Opus 4.7 is the latest flagship model from Anthropic, delivering state-of-the-art performance across reasoning, creative writing, coding, and multi-step agent workflows.",
    strengths: ["Deep reasoning", "Complex analysis", "Vision understanding", "Agentic workflows"],
    tradeoffs: ["Higher cost per token", "Slower streaming for complex tasks"],
    bestFor: ["Research analysis", "Complex coding tasks", "Multi-step agent workflows", "Document understanding"],
    examples: [
      {
        title: "Complex analysis",
        prompt: "Analyze the trade-offs between microservices and monolith architectures for a team of 12 engineers.",
        output: "For a team of 12, a modular monolith provides the best balance of velocity and maintainability..."
      }
    ],
    providers: [
      { id: "prv_anthropic_opus47", providerName: "Anthropic", region: "us-east-1", health: "active", supportsZdr: true, avgLatencyMs: 1200 },
      { id: "prv_aws_opus47", providerName: "Amazon Bedrock", region: "us-west-2", health: "active", supportsZdr: true, avgLatencyMs: 980 },
      { id: "prv_gcp_opus47", providerName: "Google Cloud", region: "us-central1", health: "active", supportsZdr: false, avgLatencyMs: 1050 }
    ],
    relatedModelSlugs: ["anthropic/claude-sonnet-4.6", "openai/gpt-5.4"],
    homepageUrl: "https://www.anthropic.com/research/claude-opus-4-7",
    paperUrl: "https://arxiv.org/abs/2604.00001",
    license: "Proprietary",
    warnings: ["This model may produce verbose outputs for simple queries."],
  },
  {
    id: "mdl_gpt54",
    slug: "openai/gpt-5.4",
    name: "GPT-5.4",
    lab: "OpenAI",
    modality: "text",
    contextLength: 128_000,
    inputPrice: 0.000005,
    outputPrice: 0.000015,
    latencyTier: "balanced",
    tags: ["reasoning", "coding", "function calling"],
    featured: true,
    weeklyTokens: "560.3B",
    weeklyTrend: "+4.37%",
    summary: "OpenAI's flagship model with improved reasoning, coding, and instruction following.",
    createdAt: "2026-03-20T00:00:00.000Z",
    overview:
      "GPT-5.4 delivers strong performance across a wide range of tasks with excellent speed and reliability for production workloads.",
    strengths: ["Fast inference", "Strong coding", "Reliable function calling", "Good cost-performance ratio"],
    tradeoffs: ["Context window smaller than competitors", "Vision is a separate endpoint"],
    bestFor: ["Production APIs", "Code generation", "Function calling pipelines", "Chat applications"],
    examples: [
      {
        title: "Code generation",
        prompt: "Write a TypeScript function that implements exponential backoff with jitter.",
        output: "function backoffWithJitter(attempt: number, baseMs = 1000, maxMs = 30000): number { ... }"
      }
    ],
    providers: [
      { id: "prv_openai_gpt54", providerName: "OpenAI", region: "us-east-1", health: "active", supportsZdr: true, avgLatencyMs: 620 },
      { id: "prv_azure_gpt54", providerName: "Azure", region: "westus2", health: "active", supportsZdr: true, avgLatencyMs: 580 }
    ],
    relatedModelSlugs: ["anthropic/claude-opus-4.7", "google/gemini-3.1-pro-preview"],
    homepageUrl: "https://openai.com/index/gpt-5-4",
    license: "Proprietary",
  },
  {
    id: "mdl_gemini_31_pro",
    slug: "google/gemini-3.1-pro-preview",
    name: "Gemini 3.1 Pro Preview",
    lab: "Google",
    modality: "multimodal",
    contextLength: 1_000_000,
    inputPrice: 0.00000125,
    outputPrice: 0.00001,
    latencyTier: "balanced",
    tags: ["multimodal", "long context", "reasoning", "coding"],
    featured: true,
    weeklyTokens: "622.3B",
    weeklyTrend: "+108.64%",
    summary: "Google's latest multimodal model with 1M context window and strong reasoning capabilities.",
    createdAt: "2026-04-10T00:00:00.000Z",
    overview:
      "Gemini 3.1 Pro Preview offers an industry-leading context window of 1M tokens with strong multimodal understanding across text, images, and code.",
    strengths: ["1M token context", "Multimodal input", "Competitive pricing", "Strong reasoning"],
    tradeoffs: ["Preview model may have instabilities", "Function calling less mature"],
    bestFor: ["Long document analysis", "Multimodal workflows", "Large codebase reasoning", "Research tasks"],
    examples: [
      {
        title: "Long context analysis",
        prompt: "Summarize the key themes across this 500-page research paper collection.",
        output: "The collection centers on three major themes: scalable alignment, emergent capabilities in frontier models..."
      }
    ],
    providers: [
      { id: "prv_google_gemini31", providerName: "Google AI Studio", region: "us-central1", health: "active", supportsZdr: false, avgLatencyMs: 750 },
      { id: "prv_vertex_gemini31", providerName: "Vertex AI", region: "us-east4", health: "active", supportsZdr: true, avgLatencyMs: 720 }
    ],
    relatedModelSlugs: ["google/gemini-3-flash-preview", "openai/gpt-5.4"]
  },
  {
    id: "mdl_claude_sonnet_46",
    slug: "anthropic/claude-sonnet-4.6",
    name: "Claude Sonnet 4.6",
    lab: "Anthropic",
    modality: "text",
    contextLength: 200_000,
    inputPrice: 0.000003,
    outputPrice: 0.000015,
    latencyTier: "balanced",
    tags: ["reasoning", "coding", "agents", "vision"],
    weeklyTokens: "1.49T",
    weeklyTrend: "+2.1%",
    summary: "Anthropic's best balance of intelligence and speed. Excellent for coding, analysis, and agentic tasks.",
    createdAt: "2026-02-15T00:00:00.000Z",
    overview:
      "Claude Sonnet 4.6 is the workhorse of the Claude family, offering strong reasoning and coding at a fraction of Opus pricing.",
    strengths: ["Excellent coding", "Fast for its capability level", "Vision support", "Good at agentic tasks"],
    tradeoffs: ["Not as deep as Opus on complex analysis", "Higher cost than economy models"],
    bestFor: ["Production coding assistants", "Agentic workflows", "Content generation", "Data analysis"],
    examples: [
      {
        title: "Code review",
        prompt: "Review this pull request for security issues and suggest improvements.",
        output: "I found 3 potential issues: 1) SQL injection in the query builder, 2) Missing rate limiting..."
      }
    ],
    providers: [
      { id: "prv_anthropic_sonnet46", providerName: "Anthropic", region: "us-east-1", health: "active", supportsZdr: true, avgLatencyMs: 680 },
      { id: "prv_aws_sonnet46", providerName: "Amazon Bedrock", region: "us-west-2", health: "active", supportsZdr: true, avgLatencyMs: 620 }
    ],
    relatedModelSlugs: ["anthropic/claude-opus-4.7", "openai/gpt-5.4"]
  },
  {
    id: "mdl_deepseek_v32",
    slug: "deepseek/deepseek-v3.2",
    name: "DeepSeek V3.2",
    lab: "DeepSeek",
    modality: "text",
    contextLength: 128_000,
    inputPrice: 0.00000027,
    outputPrice: 0.0000011,
    latencyTier: "fast",
    tags: ["reasoning", "coding", "math", "low cost"],
    weeklyTokens: "412.8B",
    weeklyTrend: "+15.3%",
    summary: "High-performance open model with excellent reasoning at a fraction of frontier model costs.",
    createdAt: "2026-03-05T00:00:00.000Z",
    overview:
      "DeepSeek V3.2 offers frontier-competitive performance on reasoning and coding benchmarks at dramatically lower per-token costs.",
    strengths: ["Extremely cost-effective", "Strong math/reasoning", "Good code generation", "Open weights"],
    tradeoffs: ["Less mature tool calling", "Fewer provider options"],
    bestFor: ["Cost-sensitive production", "Math/science workloads", "Bulk processing", "Open-source deployments"],
    examples: [
      {
        title: "Math reasoning",
        prompt: "Solve this optimization problem and show your work step by step.",
        output: "Using Lagrange multipliers, we first define the constraint surface..."
      }
    ],
    providers: [
      { id: "prv_deepseek_v32", providerName: "DeepSeek", region: "cn-east-1", health: "active", supportsZdr: false, avgLatencyMs: 480 },
      { id: "prv_together_v32", providerName: "Together AI", region: "us-west-2", health: "active", supportsZdr: false, avgLatencyMs: 520 }
    ],
    relatedModelSlugs: ["google/gemini-3-flash-preview", "minimax/minimax-m2.5"]
  },
  {
    id: "mdl_gemini_3_flash",
    slug: "google/gemini-3-flash-preview",
    name: "Gemini 3 Flash Preview",
    lab: "Google",
    modality: "multimodal",
    contextLength: 1_000_000,
    inputPrice: 0.000000015,
    outputPrice: 0.00000006,
    latencyTier: "fast",
    tags: ["multimodal", "fast", "low cost", "long context"],
    weeklyTokens: "890.1B",
    weeklyTrend: "+42.7%",
    summary: "Ultra-fast and cost-effective multimodal model with 1M context window from Google.",
    createdAt: "2026-04-01T00:00:00.000Z",
    overview:
      "Gemini 3 Flash Preview delivers impressive speed and extremely low per-token costs while maintaining strong quality across text and multimodal tasks.",
    strengths: ["Extremely fast", "Very low cost", "1M context window", "Multimodal"],
    tradeoffs: ["Less capable on complex reasoning", "Preview stability"],
    bestFor: ["High-volume classification", "Quick summarization", "Cost-sensitive applications", "Guardrail checks"],
    examples: [
      {
        title: "Quick classification",
        prompt: "Classify this support ticket by urgency and category.",
        output: "Urgency: Medium. Category: Billing inquiry. Suggested routing: finance team."
      }
    ],
    providers: [
      { id: "prv_google_flash3", providerName: "Google AI Studio", region: "us-central1", health: "active", supportsZdr: false, avgLatencyMs: 280 },
      { id: "prv_vertex_flash3", providerName: "Vertex AI", region: "us-east4", health: "active", supportsZdr: true, avgLatencyMs: 310 }
    ],
    relatedModelSlugs: ["google/gemini-3.1-pro-preview", "deepseek/deepseek-v3.2"]
  },
  {
    id: "mdl_minimax_m25",
    slug: "minimax/minimax-m2.5",
    name: "MiniMax M2.5",
    lab: "MiniMax",
    modality: "text",
    contextLength: 245_760,
    inputPrice: 0.0000004,
    outputPrice: 0.0000016,
    latencyTier: "fast",
    tags: ["chat", "coding", "low cost", "long context"],
    weeklyTokens: "198.4B",
    weeklyTrend: "+28.9%",
    summary: "Strong long-context model with excellent cost-performance balance from MiniMax.",
    createdAt: "2026-03-15T00:00:00.000Z",
    overview:
      "MiniMax M2.5 delivers competitive performance across chat, coding, and analysis tasks with a large context window at very competitive pricing.",
    strengths: ["Large context window", "Competitive pricing", "Good chat quality", "Fast responses"],
    tradeoffs: ["Less tested ecosystem", "Limited vision support"],
    bestFor: ["Chat applications", "Long document processing", "Budget-friendly production", "Content generation"],
    examples: [
      {
        title: "Document summarization",
        prompt: "Summarize the key findings from this quarterly report.",
        output: "Revenue grew 23% YoY driven by enterprise expansion. Key risk: supply chain delays in Q3..."
      }
    ],
    providers: [
      { id: "prv_minimax_m25", providerName: "MiniMax", region: "cn-north-1", health: "active", supportsZdr: false, avgLatencyMs: 390 }
    ],
    relatedModelSlugs: ["deepseek/deepseek-v3.2", "google/gemini-3-flash-preview"]
  }
];

const docsTree: DocNavNode[] = [
  {
    title: "Getting Started",
    slug: ["getting-started"],
    children: [
      { title: "Quickstart", slug: ["getting-started", "quickstart"] },
      { title: "Authentication", slug: ["getting-started", "authentication"] }
    ]
  },
  {
    title: "Routing",
    slug: ["routing"],
    children: [
      { title: "Fallback Policies", slug: ["routing", "fallback-policies"] },
      { title: "Privacy Modes", slug: ["routing", "privacy-modes"] }
    ]
  },
  {
    title: "Observability",
    slug: ["observability"],
    children: [{ title: "Request Logs", slug: ["observability", "request-logs"] }]
  }
];

const docsPages: DocPageDto[] = [
  {
    slug: ["getting-started", "quickstart"],
    title: "Quickstart",
    summary: "Go from zero to your first routed AI request with a single SDK call and trace metadata.",
    tableOfContents: [
      { id: "install", label: "Install" },
      { id: "auth", label: "Set API key" },
      { id: "request", label: "Send a request" }
    ],
    sections: [
      {
        id: "install",
        title: "Install the SDK",
        body: [
          "Use the gateway SDK when you want a typed client with retry-safe defaults and trace IDs.",
          "Every request can still be sent over plain HTTP if you prefer a lighter integration."
        ]
      },
      {
        id: "auth",
        title: "Authenticate once",
        body: [
          "Create an API key in the dashboard, scope it per environment, and keep prompt logging disabled for production workloads.",
          "Workspace settings let you enforce provider allow lists before the first request ships."
        ],
        code: {
          language: "bash",
          label: "Environment",
          value: "export OPENROUTE_API_KEY=or_live_xxx\nexport OPENROUTE_BASE_URL=https://api.openroute.dev"
        }
      },
      {
        id: "request",
        title: "Send a routed request",
        body: [
          "Point your request at a canonical model slug, then let routing policy choose the best provider at runtime.",
          "Request metadata returns provider, latency, and cost so downstream systems can audit decisions."
        ],
        code: {
          language: "ts",
          label: "TypeScript",
          value:
            "const result = await gateway.responses.create({\n  model: 'aurora-prose-1',\n  input: 'Draft a rollback plan for a failed release.',\n  route: { fallback: ['ember-lite-1'] }\n})"
        }
      }
    ]
  },
  {
    slug: ["getting-started", "authentication"],
    title: "Authentication",
    summary: "Scope keys by environment, rotate safely, and lock down spend before rollout.",
    tableOfContents: [
      { id: "scopes", label: "Scopes" },
      { id: "rotation", label: "Rotation" }
    ],
    sections: [
      {
        id: "scopes",
        title: "Key scopes",
        body: [
          "Every key can be restricted by workspace, allowed models, and per-day budget.",
          "For shared environments, attach keys to a project rather than an individual user."
        ]
      },
      {
        id: "rotation",
        title: "Rotation",
        body: [
          "Rotate keys with overlap windows so jobs can drain before the old secret is revoked.",
          "Audit logs capture who rotated a key, the reason, and whether spend limits changed at the same time."
        ]
      }
    ]
  },
  {
    slug: ["routing", "fallback-policies"],
    title: "Fallback Policies",
    summary: "Design routing ladders that trade off price, latency, and resiliency without surprising downstream apps.",
    tableOfContents: [
      { id: "strategy", label: "Strategy" },
      { id: "health", label: "Health thresholds" }
    ],
    sections: [
      {
        id: "strategy",
        title: "Define the ladder",
        body: [
          "A healthy policy starts with one primary lane and one or two intentional fallbacks, not a grab bag of random providers.",
          "Mix a premium reasoning model with a cheaper overflow option when tail latency matters less than availability."
        ]
      },
      {
        id: "health",
        title: "Tune health thresholds",
        body: [
          "Provider switching should happen before a user notices drift, not after repeated failures.",
          "Set region-specific thresholds so local incidents do not trigger a global cascade."
        ]
      }
    ]
  },
  {
    slug: ["routing", "privacy-modes"],
    title: "Privacy Modes",
    summary: "Balance trace visibility with stricter data handling, ZDR preferences, and retention controls.",
    tableOfContents: [
      { id: "modes", label: "Modes" },
      { id: "retention", label: "Retention" }
    ],
    sections: [
      {
        id: "modes",
        title: "Modes",
        body: [
          "Privacy mode disables prompt logging and blocks providers that cannot meet the workspace policy.",
          "For regulated teams, pair privacy mode with an allow list of ZDR-capable providers only."
        ]
      },
      {
        id: "retention",
        title: "Retention",
        body: [
          "Retain only aggregates when prompts should never be recoverable after execution.",
          "Request logs can still show timing, provider, status, and token totals without storing raw content."
        ]
      }
    ]
  },
  {
    slug: ["observability", "request-logs"],
    title: "Request Logs",
    summary: "Trace every request with enough context to debug failures while respecting privacy settings.",
    tableOfContents: [
      { id: "fields", label: "Fields" },
      { id: "export", label: "Export" }
    ],
    sections: [
      {
        id: "fields",
        title: "What gets stored",
        body: [
          "Logs capture request IDs, model, provider, status, latency, cost, and redaction indicators.",
          "Depending on privacy mode, raw prompts may be omitted while metadata remains searchable."
        ]
      },
      {
        id: "export",
        title: "Export safely",
        body: [
          "Exports should be filtered and time-boxed. Include only the fields needed for the investigation.",
          "Finance and support teams often need separate export presets for least-privilege access."
        ]
      }
    ]
  }
];

const pricingPage: PricingPageDto = {
  plans: [
    {
      id: "free",
      name: "Free",
      priceLabel: "$0",
      subtitle: "For testing and prototyping with rate-limited access to free models.",
      highlights: ["25+ free models", "Rate-limited access", "Community support"],
      ctaLabel: "Start free"
    },
    {
      id: "payg",
      name: "Pay As You Go",
      priceLabel: "Usage-based",
      subtitle: "For developers and teams shipping real traffic to production.",
      highlights: ["300+ models on 60+ providers", "5.5% platform fee", "Provider routing & failover", "Usage analytics"],
      ctaLabel: "Get started",
      featured: true
    },
    {
      id: "enterprise",
      name: "Enterprise",
      priceLabel: "Custom",
      subtitle: "For organizations needing governance, compliance, and dedicated support.",
      highlights: ["Bulk discounts", "SSO & RBAC", "Custom data policies", "Dedicated support"],
      ctaLabel: "Contact sales"
    }
  ],
  matrix: [
    { feature: "Platform Fees", values: ["N/A", "5.5%", "Bulk discounts"] },
    { feature: "Models", values: ["25+ free", "300+", "300+ + private"] },
    { feature: "Providers", values: ["Limited", "60+", "60+ + dedicated"] },
    { feature: "Rate Limits", values: ["Shared pool", "Per-key controls", "Custom limits"] },
    { feature: "Provider Routing", values: ["—", "✓", "✓ + policy controls"] },
    { feature: "Usage Analytics", values: ["—", "✓", "✓ + custom exports"] },
    { feature: "Privacy Controls", values: ["—", "Manual", "Org-enforced"] },
    { feature: "Support", values: ["Community", "Email", "Dedicated + SLA"] }
  ],
  faqs: [
    {
      category: "Billing and Pricing",
      question: "How does pricing work?",
      answer: "You pay the model provider's price plus a 5.5% platform fee on paid plans. Free models have no fees."
    },
    {
      category: "Billing and Pricing",
      question: "Do I need a credit card to start?",
      answer: "No. You can start with free models immediately. A payment method is only needed when you want to use paid models."
    },
    {
      category: "Usage and Rate Limits",
      question: "Can I use multiple providers for the same model?",
      answer: "Yes. OpenRoute automatically routes to the best available provider based on your routing policy preferences."
    },
    {
      category: "Usage and Rate Limits",
      question: "What happens if I exceed my rate limit?",
      answer: "Requests beyond your rate limit receive a 429 response. Upgrade your plan or contact support to increase limits."
    },
    {
      category: "Routing and Latency",
      question: "How does routing affect latency?",
      answer: "OpenRoute selects the lowest-latency healthy provider for each request. You can pin specific providers if you prefer consistency over failover."
    },
    {
      category: "Privacy and Security",
      question: "Can I force only ZDR-capable providers?",
      answer: "Yes. Workspace routing lets you allow only providers that advertise Zero Data Retention support."
    },
    {
      category: "Privacy and Security",
      question: "Is my data logged?",
      answer: "Prompt logging is opt-in. When disabled, no request content is stored. You control retention and redaction in Privacy settings."
    },
    {
      category: "Models and Features",
      question: "How often are new models added?",
      answer: "Models are added within hours of provider launch. Check the Models page or Announcements for the latest additions."
    },
    {
      category: "Reliability and Uptime",
      question: "What is your uptime SLA?",
      answer: "Enterprise plans include a 99.95% uptime SLA with credits for downtime. The platform routes around provider outages automatically."
    }
  ]
};

const enterprisePage: EnterprisePageDto = {
  pillars: [
    {
      title: "Resilient routing",
      summary: "Direct traffic across providers and regions before users see degraded quality.",
      bullets: ["Health-aware failover", "Priority ladders", "Per-workload routing rules"]
    },
    {
      title: "Governed access",
      summary: "Use org policy to decide who can call what, and which data can leave your boundary.",
      bullets: ["Provider allow lists", "Role-based controls", "Privacy mode presets"]
    },
    {
      title: "Audit-ready observability",
      summary: "Investigate latency, spend, and failure events with context that survives incident handoff.",
      bullets: ["Request traces", "Audit log trails", "Export-ready aggregates"]
    }
  ],
  benefits: [
    {
      title: "Lower outage blast radius",
      summary: "Avoid hard provider lock-in by switching lanes before a single vendor drags your app down."
    },
    {
      title: "Tighter cost control",
      summary: "See spend by model, team, project, and key without stitching multiple invoices together."
    },
    {
      title: "Faster developer onboarding",
      summary: "Ship a single API surface, then iterate on routing policy independently from application code."
    }
  ]
};

const allApps: FeaturedApp[] = [
  { id: "app_openclaw", name: "OpenClaw", category: "Personal Agents", summary: "OpenClaw is an open-source AI agent that connects to your messaging apps and takes real actions on your behalf, from running commands and browsing the web to managing files and sending emails.", route: "/apps/openclaw", maker: "OpenClaw", url: "https://openclaw.ai/", tokens: "19.4T", tags: ["Personal Agents"] },
  { id: "app_kilo", name: "Kilo Code", category: "Coding", summary: "Kilo Code is an open-source AI coding agent that works across VS Code, JetBrains, and CLI to help developers ship code faster with agentic workflows.", route: "/apps/kilo-code", maker: "Kilo", url: "https://kilocode.ai/", tokens: "6.39T", tags: ["CLI Agents", "IDE Extensions"] },
  { id: "app_claude_code", name: "Claude Code", category: "Coding", summary: "Claude Code is Anthropic's agentic coding tool that reads your entire codebase, plans and executes changes across files, runs tests, and iterates on failures, all from natural language prompts.", route: "/apps/claude-code", maker: "Anthropic", url: "https://claude.ai/", tokens: "3.64T", tags: ["CLI Agents"] },
  { id: "app_hermes", name: "Hermes Agent", category: "Agent", summary: "Hermes Agent is an open-source, self-improving AI agent by Nous Research that runs persistently with memory across sessions, and builds reusable skills from experience. It comes with 40+ built-in tools.", route: "/apps/hermes-agent", maker: "Nous Research", url: "https://nousresearch.com", tokens: "2.65T", tags: ["CLI Agents", "Personal Agents"], percentChange: "+232%" },
  { id: "app_descript", name: "Descript", category: "Creative", summary: "AI Video & Podcast Editor", route: "/apps/descript", maker: "Descript", url: "https://descript.com/", tokens: "46.4B", tags: ["Video Generation"] },
  { id: "app_isekai", name: "ISEKAI ZERO", category: "Entertainment", summary: "AI adventures. Travel with your favorite characters.", route: "/apps/isekai-zero", maker: "ISEKAI", url: "https://isekai.world/", tokens: "27.9B", tags: ["Game"] },
  { id: "app_janitor", name: "Janitor AI", category: "Entertainment", summary: "Janitor AI is a chatbot platform where users create and chat with custom AI characters for interactive roleplay, storytelling, and immersive fiction.", route: "/apps/janitor-ai", maker: "Janitor AI", tokens: "22.2B", tags: ["Roleplay"] },
  { id: "app_cline", name: "Cline", category: "Coding", summary: "Cline is an open-source AI coding agent that lives inside your IDE, autonomously exploring your codebase, editing files, running terminal commands, and using browser automation.", route: "/apps/cline", maker: "Cline", url: "https://cline.bot/", tokens: "19.2B", tags: ["IDE Extensions", "CLI Agents"] },
  { id: "app_lemonade", name: "Lemonade", category: "Coding", summary: "The AI tool for Roblox games.", route: "/apps/lemonade", maker: "Lemonade", url: "https://lemonade.gg/", tokens: "17.2B", tags: ["Programming App"], percentChange: "+37%" },
  { id: "app_roo", name: "Roo Code", category: "Coding", summary: "Roo Code is a VS Code extension that gives you a team of specialized AI agents with customizable modes for coding, architecture, debugging, and review.", route: "/apps/roo-code", maker: "Roo Code", url: "https://roocode.com/", tokens: "16.8B", tags: ["IDE Extensions", "Cloud Agents"] },
  { id: "app_langchain", name: "LangChain", category: "Developer", summary: "LangChain provides composable tools and abstractions for building LLM-powered applications.", route: "/apps/langchain", maker: "LangChain", url: "https://docs.langchain.com/", tokens: "16.6B", tags: ["SDK"], percentChange: "+349%" },
  { id: "app_mira", name: "Mira", category: "Productivity", summary: "Mira is a Telegram-native AI assistant.", route: "/apps/mira", maker: "Mira", url: "https://mira.tg/", tokens: "7.64B", tags: ["Personal Agents"], percentChange: "+100%" },
  { id: "app_sillytavern", name: "SillyTavern", category: "Entertainment", summary: "SillyTavern is the LLM frontend for power users, a chat interface that connects to any model and gives deep control through character creation, roleplay, and prompt customization.", route: "/apps/sillytavern", maker: "SillyTavern", tokens: "6.94B", tags: ["Roleplay"] },
  { id: "app_hammerai", name: "HammerAI", category: "Entertainment", summary: "Chat with AI characters for free.", route: "/apps/hammerai", maker: "HammerAI", url: "https://hammerai.com/", tokens: "6.09B", tags: ["Roleplay"] },
  { id: "app_agent_zero", name: "Agent Zero", category: "Agent", summary: "Build autonomous AI agents effortlessly.", route: "/apps/agent-zero", maker: "Agent Zero", url: "https://agent-zero.ai/", tokens: "6.01B", tags: ["Cloud Agents"] },
  { id: "app_replit", name: "Replit", category: "Coding", summary: "The easiest way to go from idea to app with AI.", route: "/apps/replit", maker: "Replit", url: "https://replit.com/", tokens: "5.86B", tags: ["Cloud IDE"] },
  { id: "app_qwen_code", name: "Qwen Code", category: "Coding", summary: "Powerful command-line AI workflow tool.", route: "/apps/qwen-code", maker: "Qwen", tokens: "5.65B", tags: ["CLI Agents"] },
  { id: "app_open_webui", name: "Open WebUI", category: "General", summary: "Open WebUI is a self-hosted AI platform providing a chat interface for Large Language Models.", route: "/apps/open-webui", maker: "Open WebUI", url: "https://openwebui.com/", tokens: "4.96B", tags: ["General Chat"] },
  { id: "app_gobii", name: "Gobii", category: "Productivity", summary: "Web browsing agents that are always on.", route: "/apps/gobii", maker: "Gobii", url: "https://gobii.ai/", tokens: "3.59B", tags: ["Cloud Agents"] },
  { id: "app_vidmuse", name: "VidMuse", category: "Creative", summary: "Generate music videos, shorts, and more from audio.", route: "/apps/vidmuse", maker: "VidMuse", url: "https://vidmuse.ai/", tokens: "3.73B", tags: ["Video Generation"] }
];

const trendingApps: FeaturedApp[] = allApps.filter((app) => app.percentChange);

const appCategories: AppCategory[] = [
  {
    title: "Top Coding Agents",
    slug: "coding",
    entries: allApps.filter((a) => a.category === "Coding").slice(0, 5)
  },
  {
    title: "Top Productivity",
    slug: "productivity",
    entries: [
      allApps.find((a) => a.id === "app_openclaw")!,
      allApps.find((a) => a.id === "app_hermes")!,
      allApps.find((a) => a.id === "app_mira")!,
      allApps.find((a) => a.id === "app_open_webui")!,
      allApps.find((a) => a.id === "app_gobii")!
    ]
  },
  {
    title: "Top Creative",
    slug: "creative",
    entries: [
      allApps.find((a) => a.id === "app_descript")!,
      allApps.find((a) => a.id === "app_vidmuse")!
    ]
  },
  {
    title: "Top Entertainment",
    slug: "entertainment",
    entries: allApps.filter((a) => a.category === "Entertainment").slice(0, 5)
  }
];

const appsPage: AppsPageDto = {
  entries: allApps,
  trending: trendingApps,
  categories: appCategories
};

const rankings: RankingRow[] = [
  { id: "rk_1", name: "OpenClaw", category: "Most Popular", score: 100, change: "19.4T" },
  { id: "rk_2", name: "Kilo Code", category: "Coding", score: 95, change: "6.39T" },
  { id: "rk_3", name: "Claude Code", category: "Coding", score: 93, change: "3.64T" },
  { id: "rk_4", name: "Hermes Agent", category: "Agent", score: 91, change: "2.65T" },
  { id: "rk_5", name: "Replit", category: "Coding", score: 89, change: "1.82T" }
];

const rankingsPage: RankingsPageDto = {
  modelLeaderboard: [
    { id: "rl_1", slug: "anthropic/claude-opus-4.7", name: "Claude Opus 4.7", lab: "anthropic", tokens: "1.39T", percentChange: "30%" },
    { id: "rl_2", slug: "anthropic/claude-sonnet-4.6", name: "Claude Sonnet 4.6", lab: "anthropic", tokens: "1.34T", percentChange: "22%" },
    { id: "rl_3", slug: "deepseek/deepseek-v3.2", name: "DeepSeek V3.2", lab: "deepseek", tokens: "1.29T", percentChange: "5%" },
    { id: "rl_4", slug: "google/gemini-3-flash-preview", name: "Gemini 3 Flash Preview", lab: "google", tokens: "1.11T", percentChange: "10%" },
    { id: "rl_5", slug: "minimax/minimax-m2.5", name: "MiniMax M2.5", lab: "minimax", tokens: "1.1T", percentChange: "1%" },
    { id: "rl_6", slug: "minimax/minimax-m2.7", name: "MiniMax M2.7", lab: "minimax", tokens: "1.07T", percentChange: "5%" },
    { id: "rl_7", slug: "openai/gpt-5.4", name: "GPT-5.4", lab: "openai", tokens: "994B", percentChange: "12%" },
    { id: "rl_8", slug: "google/gemini-3.1-pro-preview", name: "Gemini 3.1 Pro Preview", lab: "google", tokens: "572B", percentChange: "127%" },
    { id: "rl_9", slug: "google/gemini-2.5-flash-lite", name: "Gemini 2.5 Flash Lite", lab: "google", tokens: "569B", percentChange: "8%" },
    { id: "rl_10", slug: "meta/llama-4-maverick", name: "Llama 4 Maverick", lab: "meta", tokens: "412B", percentChange: "18%" }
  ],
  marketShare: [
    { lab: "Anthropic", percentage: 32.4 },
    { lab: "Google", percentage: 24.1 },
    { lab: "DeepSeek", percentage: 14.8 },
    { lab: "MiniMax", percentage: 11.2 },
    { lab: "OpenAI", percentage: 9.3 },
    { lab: "Meta", percentage: 5.1 },
    { lab: "Other", percentage: 3.1 }
  ],
  categories: ["Programming", "English", "Python", "Context Length", "Tool Calls", "Images"],
  topApps: [
    { id: "ta_1", name: "OpenClaw", description: "Open-source AI agent that connects to your messaging apps and takes real actions on your behalf.", tokens: "387B" },
    { id: "ta_2", name: "Hermes Agent", description: "Open-source, self-improving AI agent with memory across sessions and 40+ built-in tools.", tokens: "258B" },
    { id: "ta_3", name: "Kilo Code", description: "Open-source AI coding agent that works across VS Code, JetBrains, and CLI.", tokens: "202B" },
    { id: "ta_4", name: "Claude Code", description: "Anthropic's agentic coding tool that reads your entire codebase, plans and executes changes across files.", tokens: "126B" },
    { id: "ta_5", name: "Descript", description: "AI Video & Podcast Editor.", tokens: "46.4B" },
    { id: "ta_6", name: "Cline", description: "Open-source AI coding agent that lives inside your IDE, autonomously exploring your codebase.", tokens: "19.2B" },
    { id: "ta_7", name: "Roo Code", description: "VS Code extension with specialized AI agents for coding, architecture, debugging, and review.", tokens: "16.8B" }
  ]
};

const homePage: HomePageDto = {
  stats: {
    totalRequests: "70T",
    modelsOnline: "300+",
    providersConnected: "60+",
    averageLatency: "5M+"
  },
  featuredModels: models.filter((model) => model.featured),
  useCases: [
    { id: "uc_1", title: "Agent orchestration", summary: "Send coding, reasoning, and classification to the right lane.", metric: "29% lower blended cost" },
    { id: "uc_2", title: "Enterprise copilots", summary: "Ship privacy modes and audit trails without custom glue code.", metric: "3x faster onboarding" },
    { id: "uc_3", title: "Ops resilience", summary: "Fail over across providers and keep critical paths alive during incidents.", metric: "48% lower outage spillover" }
  ],
  featuredApps: appsPage.entries.slice(0, 3),
  announcements
};

function paginate(items: ModelDetailDto[], page = 1, pageSize = 6): PaginatedResponse<ModelDetailDto> {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const startIndex = (page - 1) * pageSize;

  return {
    items: items.slice(startIndex, startIndex + pageSize),
    page,
    pageSize,
    totalItems,
    totalPages
  };
}

export const publicMockService: PublicService = {
  async getHomePage() {
    await simulateLatency(250);
    return homePage;
  },
  async getPricingPage() {
    await simulateLatency(180);
    return pricingPage;
  },
  async getEnterprisePage() {
    await simulateLatency(180);
    return enterprisePage;
  },
  async getAppsPage() {
    await simulateLatency(180);
    return appsPage;
  },
  async getRankings() {
    await simulateLatency(180);
    return rankings;
  },
  async getRankingsPage() {
    await simulateLatency(200);
    return rankingsPage;
  },
  async getAnnouncements() {
    await simulateLatency(160);
    return announcements;
  },
  async listModels(params) {
    await simulateLatency(260);

    let filtered = [...models];

    if (params.search) {
      const search = params.search.toLowerCase();
      filtered = filtered.filter(
        (model) =>
          model.name.toLowerCase().includes(search) ||
          model.lab.toLowerCase().includes(search) ||
          model.tags.some((tag) => tag.toLowerCase().includes(search))
      );
    }

    if (params.modality) {
      filtered = filtered.filter((model) => model.modality === params.modality);
    }

    if (params.featured) {
      filtered = filtered.filter((model) => model.featured);
    }

    const sortBy = params.sort_by ?? "newest";
    const sortOrder = params.sort_order ?? "desc";

    filtered.sort((left, right) => {
      const multiplier = sortOrder === "asc" ? 1 : -1;

      if (sortBy === "price") {
        return (left.outputPrice - right.outputPrice) * multiplier;
      }

      if (sortBy === "context_length") {
        return (left.contextLength - right.contextLength) * multiplier;
      }

      if (sortBy === "newest") {
        const leftDate = left.createdAt ?? "";
        const rightDate = right.createdAt ?? "";
        return leftDate.localeCompare(rightDate) * multiplier;
      }

      if (sortBy === "popularity" || sortBy === "weekly") {
        const leftTokens = Number(left.weeklyTokens ?? "0");
        const rightTokens = Number(right.weeklyTokens ?? "0");
        return (leftTokens - rightTokens) * multiplier;
      }

      if (sortBy === "latency") {
        return 0;
      }

      if (sortBy === "throughput") {
        return 0;
      }

      return left.name.localeCompare(right.name) * multiplier;
    });

    return paginate(filtered, params.page ?? 1, params.page_size ?? 10);
  },
  async getModelBySlug(slug) {
    await simulateLatency(220);
    return models.find((model) => model.slug === slug) ?? null;
  },
  async getDocTree() {
    await simulateLatency(120);
    return docsTree;
  },
  async getDocPage(slug) {
    await simulateLatency(150);
    const normalizedSlug = slug.length ? slug : ["getting-started", "quickstart"];
    return docsPages.find((page) => page.slug.join("/") === normalizedSlug.join("/")) ?? null;
  }
};
