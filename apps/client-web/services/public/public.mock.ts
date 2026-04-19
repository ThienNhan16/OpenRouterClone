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
  },
  {
    id: "mdl_gpt4o_mini",
    slug: "openai/gpt-4o-mini",
    name: "GPT-4o Mini",
    lab: "OpenAI",
    modality: "text",
    contextLength: 128_000,
    inputPrice: 0.00000015,
    outputPrice: 0.0000006,
    latencyTier: "fast",
    tags: ["fast", "low cost", "function calling", "vision"],
    weeklyTokens: "1.82T",
    weeklyTrend: "+1.2%",
    summary: "OpenAI's most cost-efficient small model. Great for classification, extraction, and simple chat.",
    createdAt: "2025-07-18T00:00:00.000Z",
    overview: "GPT-4o Mini is OpenAI's affordable, fast model ideal for lightweight tasks — classification, entity extraction, simple chat, and function calling at very low cost.",
    strengths: ["Extremely fast", "Very low cost", "Good function calling", "Vision support"],
    tradeoffs: ["Weaker on complex reasoning", "Shorter outputs than larger models"],
    bestFor: ["Classification tasks", "Entity extraction", "Simple chatbots", "High-volume pipelines"],
    examples: [{ title: "Classification", prompt: "Classify this email: 'Your order has shipped'", output: "Category: Order Update. Sentiment: Positive. Priority: Low." }],
    providers: [
      { id: "prv_openai_4omini", providerName: "OpenAI", region: "us-east-1", health: "active", supportsZdr: true, avgLatencyMs: 320 },
      { id: "prv_azure_4omini", providerName: "Azure", region: "westus2", health: "active", supportsZdr: true, avgLatencyMs: 290 }
    ],
    relatedModelSlugs: ["openai/gpt-5.4", "openai/gpt-4o"]
  },
  {
    id: "mdl_gpt4o",
    slug: "openai/gpt-4o",
    name: "GPT-4o",
    lab: "OpenAI",
    modality: "multimodal",
    contextLength: 128_000,
    inputPrice: 0.0000025,
    outputPrice: 0.00001,
    latencyTier: "balanced",
    tags: ["multimodal", "vision", "function calling", "reasoning"],
    weeklyTokens: "980.5B",
    weeklyTrend: "-3.1%",
    summary: "OpenAI's versatile multimodal model with vision, audio, and strong reasoning.",
    createdAt: "2025-05-13T00:00:00.000Z",
    overview: "GPT-4o is OpenAI's multimodal flagship, handling text, images, and audio natively. It balances strong reasoning with fast inference for production applications.",
    strengths: ["Native multimodal", "Strong reasoning", "Fast inference", "Excellent tool use"],
    tradeoffs: ["Superseded by GPT-5.4 for text", "Higher cost than mini variants"],
    bestFor: ["Multimodal applications", "Production chat", "Complex tool use", "Image understanding"],
    examples: [{ title: "Image analysis", prompt: "What's in this image and what architectural style is the building?", output: "The image shows a Gothic Revival cathedral with flying buttresses and pointed arches..." }],
    providers: [
      { id: "prv_openai_4o", providerName: "OpenAI", region: "us-east-1", health: "active", supportsZdr: true, avgLatencyMs: 520 },
      { id: "prv_azure_4o", providerName: "Azure", region: "westus2", health: "active", supportsZdr: true, avgLatencyMs: 480 }
    ],
    relatedModelSlugs: ["openai/gpt-5.4", "openai/gpt-4o-mini"]
  },
  {
    id: "mdl_claude_haiku_45",
    slug: "anthropic/claude-haiku-4.5",
    name: "Claude Haiku 4.5",
    lab: "Anthropic",
    modality: "text",
    contextLength: 200_000,
    inputPrice: 0.0000008,
    outputPrice: 0.000004,
    latencyTier: "fast",
    tags: ["fast", "coding", "agents", "low cost"],
    weeklyTokens: "720.2B",
    weeklyTrend: "+5.8%",
    summary: "Anthropic's fastest model. Near Sonnet-level quality at Haiku speed and cost.",
    createdAt: "2026-01-10T00:00:00.000Z",
    overview: "Claude Haiku 4.5 delivers near-frontier intelligence at a fraction of the cost, matching Sonnet 4's performance on coding and reasoning while maintaining sub-second latency.",
    strengths: ["Fastest Claude model", "Near-Sonnet quality", "Excellent for agents", "Low cost"],
    tradeoffs: ["Less capable on very complex tasks", "Shorter max output"],
    bestFor: ["Real-time chat", "Code completion", "Lightweight agents", "High-volume processing"],
    examples: [{ title: "Quick code fix", prompt: "Fix the bug in this function: function add(a, b) { return a - b; }", output: "The bug is using subtraction instead of addition. Fixed: function add(a, b) { return a + b; }" }],
    providers: [
      { id: "prv_anthropic_haiku45", providerName: "Anthropic", region: "us-east-1", health: "active", supportsZdr: true, avgLatencyMs: 350 },
      { id: "prv_aws_haiku45", providerName: "Amazon Bedrock", region: "us-west-2", health: "active", supportsZdr: true, avgLatencyMs: 320 }
    ],
    relatedModelSlugs: ["anthropic/claude-sonnet-4.6", "anthropic/claude-opus-4.7"]
  },
  {
    id: "mdl_llama4_maverick",
    slug: "meta-llama/llama-4-maverick",
    name: "Llama 4 Maverick",
    lab: "Meta",
    modality: "text",
    contextLength: 1_000_000,
    inputPrice: 0.0000002,
    outputPrice: 0.0000006,
    latencyTier: "fast",
    tags: ["open source", "reasoning", "coding", "long context"],
    weeklyTokens: "385.7B",
    weeklyTrend: "+62.4%",
    summary: "Meta's open-weight MoE model with 1M context and strong reasoning at extremely low cost.",
    createdAt: "2026-04-05T00:00:00.000Z",
    overview: "Llama 4 Maverick is a 400B-parameter mixture-of-experts model with 17 active experts. It offers frontier-competitive quality at a fraction of the cost of closed models.",
    strengths: ["Open weights", "1M context", "Extremely low cost", "Strong multilingual"],
    tradeoffs: ["MoE can have inconsistent quality", "Less refined tool use"],
    bestFor: ["Cost-sensitive production", "Open-source deployments", "Multilingual tasks", "Long context work"],
    examples: [{ title: "Multilingual", prompt: "Translate and summarize this Japanese legal document into English.", output: "This contract establishes a joint venture between Company A and Company B for semiconductor R&D..." }],
    providers: [
      { id: "prv_together_llama4", providerName: "Together AI", region: "us-west-2", health: "active", supportsZdr: false, avgLatencyMs: 420 },
      { id: "prv_fireworks_llama4", providerName: "Fireworks AI", region: "us-west-2", health: "active", supportsZdr: false, avgLatencyMs: 380 },
      { id: "prv_deepinfra_llama4", providerName: "DeepInfra", region: "us-east-1", health: "active", supportsZdr: false, avgLatencyMs: 450 }
    ],
    relatedModelSlugs: ["meta-llama/llama-4-scout", "deepseek/deepseek-v3.2"],
    license: "Llama 4 Community License"
  },
  {
    id: "mdl_llama4_scout",
    slug: "meta-llama/llama-4-scout",
    name: "Llama 4 Scout",
    lab: "Meta",
    modality: "multimodal",
    contextLength: 10_000_000,
    inputPrice: 0.00000015,
    outputPrice: 0.0000006,
    latencyTier: "fast",
    tags: ["open source", "multimodal", "long context", "low cost"],
    weeklyTokens: "290.1B",
    weeklyTrend: "+85.3%",
    summary: "Meta's multimodal MoE model with an unprecedented 10M context window.",
    createdAt: "2026-04-05T00:00:00.000Z",
    overview: "Llama 4 Scout is a 109B-parameter natively multimodal MoE with 16 active experts and a 10M token context window — the longest of any production model.",
    strengths: ["10M token context", "Natively multimodal", "Open weights", "Very low cost"],
    tradeoffs: ["Less capable than Maverick on hard reasoning", "New model, still maturing"],
    bestFor: ["Massive document ingestion", "Multimodal analysis", "Codebase-wide understanding", "Research"],
    examples: [{ title: "Huge codebase analysis", prompt: "Analyze this entire monorepo and suggest architectural improvements.", output: "After reviewing 2,400 files, I identified 3 key architectural concerns: circular dependencies between..." }],
    providers: [
      { id: "prv_together_scout", providerName: "Together AI", region: "us-west-2", health: "active", supportsZdr: false, avgLatencyMs: 480 },
      { id: "prv_fireworks_scout", providerName: "Fireworks AI", region: "us-west-2", health: "active", supportsZdr: false, avgLatencyMs: 440 }
    ],
    relatedModelSlugs: ["meta-llama/llama-4-maverick", "google/gemini-3-flash-preview"],
    license: "Llama 4 Community License"
  },
  {
    id: "mdl_mistral_large",
    slug: "mistralai/mistral-large-2",
    name: "Mistral Large 2",
    lab: "Mistral AI",
    modality: "text",
    contextLength: 128_000,
    inputPrice: 0.000002,
    outputPrice: 0.000006,
    latencyTier: "balanced",
    tags: ["reasoning", "coding", "multilingual", "function calling"],
    weeklyTokens: "156.8B",
    weeklyTrend: "+3.4%",
    summary: "Mistral's flagship 123B model with excellent multilingual and coding performance.",
    createdAt: "2025-11-20T00:00:00.000Z",
    overview: "Mistral Large 2 is a 123B-parameter dense model excelling at complex reasoning, code generation, and multilingual tasks across 12+ languages.",
    strengths: ["Strong multilingual", "Good reasoning", "Competitive coding", "European hosting options"],
    tradeoffs: ["Smaller context than competitors", "Fewer providers"],
    bestFor: ["European compliance", "Multilingual production", "Code generation", "Function calling"],
    examples: [{ title: "Multilingual code review", prompt: "Review this Python code and explain issues in French.", output: "J'ai identifié trois problèmes principaux: 1) Une fuite de mémoire dans la boucle for..." }],
    providers: [
      { id: "prv_mistral_large2", providerName: "Mistral AI", region: "eu-west-1", health: "active", supportsZdr: true, avgLatencyMs: 580 },
      { id: "prv_azure_mistral", providerName: "Azure", region: "westeurope", health: "active", supportsZdr: true, avgLatencyMs: 620 }
    ],
    relatedModelSlugs: ["mistralai/mistral-small-3.2", "anthropic/claude-sonnet-4.6"],
    license: "Mistral Research License"
  },
  {
    id: "mdl_mistral_small",
    slug: "mistralai/mistral-small-3.2",
    name: "Mistral Small 3.2",
    lab: "Mistral AI",
    modality: "text",
    contextLength: 128_000,
    inputPrice: 0.0000001,
    outputPrice: 0.0000003,
    latencyTier: "fast",
    tags: ["fast", "low cost", "multilingual", "coding"],
    weeklyTokens: "234.5B",
    weeklyTrend: "+18.2%",
    summary: "Mistral's efficient small model — fast, affordable, and strong on multilingual tasks.",
    createdAt: "2026-02-28T00:00:00.000Z",
    overview: "Mistral Small 3.2 is a 24B-parameter model that punches well above its weight class, offering excellent quality for chat, coding, and multilingual tasks at very low cost.",
    strengths: ["Extremely fast", "Very low cost", "Good multilingual", "Open weights"],
    tradeoffs: ["Limited on complex reasoning", "No vision"],
    bestFor: ["High-volume chat", "Simple coding tasks", "Multilingual support", "Budget production"],
    examples: [{ title: "Quick translation", prompt: "Translate 'Hello, how can I help you today?' into Spanish, German, and Japanese.", output: "Spanish: ¡Hola! ¿Cómo puedo ayudarte hoy?\nGerman: Hallo, wie kann ich Ihnen heute helfen?\nJapanese: こんにちは、今日はどのようにお手伝いできますか？" }],
    providers: [
      { id: "prv_mistral_small32", providerName: "Mistral AI", region: "eu-west-1", health: "active", supportsZdr: true, avgLatencyMs: 240 },
      { id: "prv_together_mistral", providerName: "Together AI", region: "us-west-2", health: "active", supportsZdr: false, avgLatencyMs: 280 }
    ],
    relatedModelSlugs: ["mistralai/mistral-large-2", "meta-llama/llama-4-scout"],
    license: "Apache 2.0"
  },
  {
    id: "mdl_qwen3_235b",
    slug: "qwen/qwen3-235b-a22b",
    name: "Qwen3 235B A22B",
    lab: "Qwen",
    modality: "text",
    contextLength: 131_072,
    inputPrice: 0.0000003,
    outputPrice: 0.0000012,
    latencyTier: "balanced",
    tags: ["reasoning", "coding", "math", "open source"],
    weeklyTokens: "178.2B",
    weeklyTrend: "+45.6%",
    summary: "Alibaba's flagship MoE model with strong reasoning and coding at competitive cost.",
    createdAt: "2026-04-12T00:00:00.000Z",
    overview: "Qwen3 235B is a 235B-parameter MoE model with 22B active parameters, delivering frontier-competitive reasoning and coding performance at significantly lower cost.",
    strengths: ["Strong reasoning", "Excellent math", "Open weights", "Good cost-performance"],
    tradeoffs: ["Fewer Western providers", "Less refined instruction following"],
    bestFor: ["Math and science", "Code generation", "Research tasks", "Open-source deployments"],
    examples: [{ title: "Math proof", prompt: "Prove that the square root of 2 is irrational.", output: "Proof by contradiction: Assume √2 = p/q where p, q are coprime integers..." }],
    providers: [
      { id: "prv_together_qwen3", providerName: "Together AI", region: "us-west-2", health: "active", supportsZdr: false, avgLatencyMs: 520 },
      { id: "prv_fireworks_qwen3", providerName: "Fireworks AI", region: "us-west-2", health: "active", supportsZdr: false, avgLatencyMs: 490 }
    ],
    relatedModelSlugs: ["deepseek/deepseek-v3.2", "meta-llama/llama-4-maverick"],
    license: "Apache 2.0"
  },
  {
    id: "mdl_deepseek_r1",
    slug: "deepseek/deepseek-r1",
    name: "DeepSeek R1",
    lab: "DeepSeek",
    modality: "text",
    contextLength: 64_000,
    inputPrice: 0.00000055,
    outputPrice: 0.0000022,
    latencyTier: "deep",
    tags: ["reasoning", "math", "coding", "chain of thought"],
    weeklyTokens: "310.4B",
    weeklyTrend: "+8.7%",
    summary: "DeepSeek's reasoning-specialized model with built-in chain-of-thought capabilities.",
    createdAt: "2026-01-20T00:00:00.000Z",
    overview: "DeepSeek R1 is a reasoning-first model that uses extended chain-of-thought to solve complex math, science, and coding problems with high accuracy.",
    strengths: ["Deep reasoning", "Strong math/science", "Chain-of-thought built in", "Open weights"],
    tradeoffs: ["Slower due to reasoning tokens", "Higher effective cost", "Verbose outputs"],
    bestFor: ["Complex math problems", "Scientific reasoning", "Hard coding challenges", "Research"],
    examples: [{ title: "Complex reasoning", prompt: "How many r's are in the word 'strawberry'?", output: "Let me count carefully: s-t-r-a-w-b-e-r-r-y. The letter 'r' appears at positions 3, 8, and 9. There are 3 r's." }],
    providers: [
      { id: "prv_deepseek_r1", providerName: "DeepSeek", region: "cn-east-1", health: "active", supportsZdr: false, avgLatencyMs: 1800 },
      { id: "prv_together_r1", providerName: "Together AI", region: "us-west-2", health: "active", supportsZdr: false, avgLatencyMs: 1650 }
    ],
    relatedModelSlugs: ["deepseek/deepseek-v3.2", "openai/gpt-5.4"],
    license: "MIT"
  },
  {
    id: "mdl_gemini_flash_2",
    slug: "google/gemini-2.5-flash-preview",
    name: "Gemini 2.5 Flash Preview",
    lab: "Google",
    modality: "multimodal",
    contextLength: 1_000_000,
    inputPrice: 0.000000075,
    outputPrice: 0.0000003,
    latencyTier: "fast",
    tags: ["multimodal", "fast", "reasoning", "thinking"],
    weeklyTokens: "1.12T",
    weeklyTrend: "+12.1%",
    summary: "Google's thinking-capable flash model with multimodal input and 1M context.",
    createdAt: "2026-03-25T00:00:00.000Z",
    overview: "Gemini 2.5 Flash combines speed with built-in thinking capability, processing text, images, and video with a 1M token context window at very competitive pricing.",
    strengths: ["Built-in thinking", "Multimodal", "1M context", "Very fast"],
    tradeoffs: ["Preview model", "Less capable than Pro variant"],
    bestFor: ["Reasoning tasks requiring speed", "Multimodal analysis", "Cost-effective production", "Video understanding"],
    examples: [{ title: "Video analysis", prompt: "Describe what happens in this 30-second product demo video.", output: "The video shows a mobile app walkthrough: the user opens the app, navigates to settings..." }],
    providers: [
      { id: "prv_google_flash25", providerName: "Google AI Studio", region: "us-central1", health: "active", supportsZdr: false, avgLatencyMs: 310 },
      { id: "prv_vertex_flash25", providerName: "Vertex AI", region: "us-east4", health: "active", supportsZdr: true, avgLatencyMs: 340 }
    ],
    relatedModelSlugs: ["google/gemini-3-flash-preview", "google/gemini-3.1-pro-preview"]
  },
  {
    id: "mdl_command_r_plus",
    slug: "cohere/command-r-plus-08-2024",
    name: "Command R+",
    lab: "Cohere",
    modality: "text",
    contextLength: 128_000,
    inputPrice: 0.000002,
    outputPrice: 0.00001,
    latencyTier: "balanced",
    tags: ["RAG", "search", "multilingual", "enterprise"],
    weeklyTokens: "45.3B",
    weeklyTrend: "-2.1%",
    summary: "Cohere's enterprise-grade model optimized for RAG, search, and multilingual tasks.",
    createdAt: "2025-08-15T00:00:00.000Z",
    overview: "Command R+ is purpose-built for enterprise RAG workflows with strong grounding, citation generation, and multilingual support across 10+ languages.",
    strengths: ["Excellent RAG performance", "Built-in citation grounding", "Strong multilingual", "Enterprise features"],
    tradeoffs: ["Not as strong on general reasoning", "Limited vision"],
    bestFor: ["Enterprise RAG", "Search-augmented generation", "Multilingual support", "Grounded responses"],
    examples: [{ title: "RAG with citations", prompt: "Based on these documents, what are the Q3 revenue projections?", output: "Based on the Q2 earnings report [Doc 1, p.12], Q3 revenue is projected at $2.3B, representing 15% YoY growth [Doc 2, p.5]." }],
    providers: [
      { id: "prv_cohere_rplus", providerName: "Cohere", region: "us-east-1", health: "active", supportsZdr: true, avgLatencyMs: 680 }
    ],
    relatedModelSlugs: ["openai/gpt-4o", "anthropic/claude-sonnet-4.6"]
  },
  {
    id: "mdl_claude_35_sonnet",
    slug: "anthropic/claude-3.5-sonnet",
    name: "Claude 3.5 Sonnet",
    lab: "Anthropic",
    modality: "text",
    contextLength: 200_000,
    inputPrice: 0.000003,
    outputPrice: 0.000015,
    latencyTier: "balanced",
    tags: ["coding", "reasoning", "vision", "multimodal"],
    weeklyTokens: "320.8B",
    weeklyTrend: "-8.5%",
    summary: "Anthropic's previous-gen Sonnet — still widely used for coding and analysis tasks.",
    createdAt: "2025-10-22T00:00:00.000Z",
    overview: "Claude 3.5 Sonnet delivers strong coding, reasoning, and multimodal capabilities. While superseded by 4.x models, it remains popular for its proven reliability.",
    strengths: ["Proven reliability", "Strong coding", "Vision support", "Good value"],
    tradeoffs: ["Superseded by Sonnet 4.6", "Older architecture"],
    bestFor: ["Production coding", "Content analysis", "Image understanding", "Proven reliability needs"],
    examples: [{ title: "Code refactoring", prompt: "Refactor this class to use the strategy pattern.", output: "Here's the refactored code with a Strategy interface and concrete implementations..." }],
    providers: [
      { id: "prv_anthropic_35s", providerName: "Anthropic", region: "us-east-1", health: "active", supportsZdr: true, avgLatencyMs: 620 },
      { id: "prv_aws_35s", providerName: "Amazon Bedrock", region: "us-west-2", health: "active", supportsZdr: true, avgLatencyMs: 580 },
      { id: "prv_gcp_35s", providerName: "Google Cloud", region: "us-central1", health: "active", supportsZdr: false, avgLatencyMs: 640 }
    ],
    relatedModelSlugs: ["anthropic/claude-sonnet-4.6", "anthropic/claude-haiku-4.5"]
  },
  {
    id: "mdl_phi4",
    slug: "microsoft/phi-4",
    name: "Phi-4",
    lab: "Microsoft",
    modality: "text",
    contextLength: 16_384,
    inputPrice: 0.00000007,
    outputPrice: 0.00000014,
    latencyTier: "fast",
    tags: ["small", "fast", "coding", "math", "open source"],
    weeklyTokens: "89.4B",
    weeklyTrend: "+22.1%",
    summary: "Microsoft's compact 14B model punching well above its weight on reasoning and math.",
    createdAt: "2025-12-12T00:00:00.000Z",
    overview: "Phi-4 is a 14B-parameter model that achieves remarkable reasoning and math performance for its size, making it ideal for edge deployment and cost-sensitive applications.",
    strengths: ["Tiny model, big performance", "Extremely low cost", "Great for edge/local", "Strong math"],
    tradeoffs: ["Small context window", "Limited on complex multi-turn", "No vision"],
    bestFor: ["Edge deployment", "Math tutoring", "Cost-sensitive batch processing", "Local inference"],
    examples: [{ title: "Math tutoring", prompt: "Explain how to solve 2x + 5 = 13 step by step.", output: "Step 1: Subtract 5 from both sides → 2x = 8. Step 2: Divide both sides by 2 → x = 4." }],
    providers: [
      { id: "prv_azure_phi4", providerName: "Azure", region: "westus2", health: "active", supportsZdr: true, avgLatencyMs: 180 },
      { id: "prv_together_phi4", providerName: "Together AI", region: "us-west-2", health: "active", supportsZdr: false, avgLatencyMs: 200 }
    ],
    relatedModelSlugs: ["mistralai/mistral-small-3.2", "google/gemini-3-flash-preview"],
    license: "MIT"
  },
  {
    id: "mdl_grok3",
    slug: "x-ai/grok-3",
    name: "Grok 3",
    lab: "xAI",
    modality: "text",
    contextLength: 131_072,
    inputPrice: 0.000003,
    outputPrice: 0.000015,
    latencyTier: "balanced",
    tags: ["reasoning", "coding", "real-time", "function calling"],
    weeklyTokens: "142.6B",
    weeklyTrend: "+31.5%",
    summary: "xAI's frontier model with strong reasoning and real-time knowledge capabilities.",
    createdAt: "2026-02-20T00:00:00.000Z",
    overview: "Grok 3 delivers frontier-level reasoning and coding with access to real-time knowledge through X integration, making it unique among large language models.",
    strengths: ["Strong reasoning", "Real-time knowledge", "Good coding", "Fast for its size"],
    tradeoffs: ["Limited provider options", "Less established ecosystem"],
    bestFor: ["Real-time analysis", "Coding tasks", "Current events reasoning", "Technical Q&A"],
    examples: [{ title: "Current events analysis", prompt: "Analyze the latest developments in AI regulation in the EU.", output: "The EU AI Act entered full enforcement in February 2025, with key provisions around..." }],
    providers: [
      { id: "prv_xai_grok3", providerName: "xAI", region: "us-east-1", health: "active", supportsZdr: false, avgLatencyMs: 720 }
    ],
    relatedModelSlugs: ["openai/gpt-5.4", "anthropic/claude-opus-4.7"]
  },
  {
    id: "mdl_gemma3_27b",
    slug: "google/gemma-3-27b-it",
    name: "Gemma 3 27B",
    lab: "Google",
    modality: "text",
    contextLength: 131_072,
    inputPrice: 0.0000001,
    outputPrice: 0.0000002,
    latencyTier: "fast",
    tags: ["open source", "fast", "low cost", "coding"],
    weeklyTokens: "156.3B",
    weeklyTrend: "+12.8%",
    summary: "Google's open 27B model with excellent quality-to-cost ratio for production workloads.",
    createdAt: "2026-03-12T00:00:00.000Z",
    overview: "Gemma 3 27B is Google's open-weight instruction-tuned model delivering strong performance on coding, reasoning, and chat at extremely low inference cost.",
    strengths: ["Open weights", "Very low cost", "Good quality for size", "Fast inference"],
    tradeoffs: ["Not frontier quality", "Limited multilingual", "No vision"],
    bestFor: ["Budget production", "Open-source deployments", "Simple coding tasks", "High-volume chat"],
    examples: [{ title: "Code explanation", prompt: "Explain what this regex does: /^(?=.*[A-Z])(?=.*\\d).{8,}$/", output: "This regex validates passwords: requires at least one uppercase letter, one digit, and minimum 8 characters." }],
    providers: [
      { id: "prv_together_gemma3", providerName: "Together AI", region: "us-west-2", health: "active", supportsZdr: false, avgLatencyMs: 260 },
      { id: "prv_deepinfra_gemma3", providerName: "DeepInfra", region: "us-east-1", health: "active", supportsZdr: false, avgLatencyMs: 280 }
    ],
    relatedModelSlugs: ["microsoft/phi-4", "mistralai/mistral-small-3.2"],
    license: "Gemma License"
  },
  {
    id: "mdl_claude_opus_46",
    slug: "anthropic/claude-opus-4.6",
    name: "Claude Opus 4.6",
    lab: "Anthropic",
    modality: "text",
    contextLength: 200_000,
    inputPrice: 0.000015,
    outputPrice: 0.000075,
    latencyTier: "deep",
    tags: ["reasoning", "coding", "agents", "vision"],
    weeklyTokens: "52.1B",
    weeklyTrend: "-15.3%",
    summary: "Anthropic's previous-gen flagship. Still among the strongest models for complex coding and agentic work.",
    createdAt: "2025-12-01T00:00:00.000Z",
    overview: "Claude Opus 4.6 is Anthropic's previous flagship, known for deep reasoning, complex code generation, and multi-step agentic workflows. Superseded by Opus 4.7 but still widely trusted.",
    strengths: ["Proven flagship quality", "Deep reasoning", "Excellent coding", "Reliable agentic execution"],
    tradeoffs: ["Superseded by Opus 4.7", "Higher cost", "Slower streaming"],
    bestFor: ["Complex software engineering", "Long-running agents", "Research analysis", "Mission-critical tasks"],
    examples: [{ title: "Multi-file refactor", prompt: "Refactor this Express.js API from callbacks to async/await across all route handlers.", output: "I'll refactor each handler systematically. Starting with auth routes..." }],
    providers: [
      { id: "prv_anthropic_opus46", providerName: "Anthropic", region: "us-east-1", health: "active", supportsZdr: true, avgLatencyMs: 1100 },
      { id: "prv_aws_opus46", providerName: "Amazon Bedrock", region: "us-west-2", health: "active", supportsZdr: true, avgLatencyMs: 950 }
    ],
    relatedModelSlugs: ["anthropic/claude-opus-4.7", "anthropic/claude-sonnet-4.6"]
  },
  {
    id: "mdl_perplexity_sonar",
    slug: "perplexity/sonar-pro",
    name: "Sonar Pro",
    lab: "Perplexity",
    modality: "text",
    contextLength: 200_000,
    inputPrice: 0.000003,
    outputPrice: 0.000015,
    latencyTier: "balanced",
    tags: ["search", "grounding", "citations", "real-time"],
    weeklyTokens: "67.8B",
    weeklyTrend: "+9.4%",
    summary: "Perplexity's search-grounded model that cites real sources in every response.",
    createdAt: "2026-02-10T00:00:00.000Z",
    overview: "Sonar Pro is Perplexity's flagship search-augmented model, providing grounded answers with citations from real-time web search results.",
    strengths: ["Real-time web search", "Cited responses", "Factual grounding", "Current information"],
    tradeoffs: ["Depends on search quality", "Not suitable for creative tasks", "Higher latency"],
    bestFor: ["Research queries", "Fact-checking", "Current events", "Grounded Q&A"],
    examples: [{ title: "Grounded research", prompt: "What are the latest developments in solid-state batteries?", output: "According to recent reports [1], Toyota announced mass production plans for 2027 [2]..." }],
    providers: [
      { id: "prv_perplexity_sonar", providerName: "Perplexity", region: "us-east-1", health: "active", supportsZdr: false, avgLatencyMs: 1200 }
    ],
    relatedModelSlugs: ["cohere/command-r-plus-08-2024", "x-ai/grok-3"]
  },
  {
    id: "mdl_openrouter_elephant",
    slug: "openrouter/elephant-alpha",
    name: "Elephant Alpha",
    lab: "OpenRouter",
    modality: "text",
    contextLength: 262_144,
    inputPrice: 0,
    outputPrice: 0,
    latencyTier: "balanced",
    tags: ["free", "coding", "agents", "function calling"],
    featured: true,
    weeklyTokens: "530.2B",
    weeklyTrend: "+120.4%",
    summary: "OpenRouter's own 100B model — free to use, strong coding and agentic performance.",
    createdAt: "2026-04-13T00:00:00.000Z",
    overview: "Elephant Alpha is OpenRouter's in-house 100B model focused on intelligence efficiency. It delivers strong coding, debugging, and agent performance at zero cost to users.",
    strengths: ["Completely free", "Strong coding", "256K context", "Function calling"],
    tradeoffs: ["Prompts may be logged", "Less proven than established models", "Rate limited"],
    bestFor: ["Free-tier development", "Code completion", "Lightweight agents", "Testing and prototyping"],
    examples: [{ title: "Code debugging", prompt: "Find and fix the bug in this React component that causes infinite re-renders.", output: "The issue is the useEffect dependency array includes an object created during render. Move the object creation outside or use useMemo..." }],
    providers: [
      { id: "prv_openrouter_elephant", providerName: "OpenRouter", region: "us-east-1", health: "active", supportsZdr: false, avgLatencyMs: 550 }
    ],
    relatedModelSlugs: ["google/gemini-3-flash-preview", "meta-llama/llama-4-maverick"],
    warnings: ["Prompts and completions may be logged by the provider and used to improve the model."]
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
