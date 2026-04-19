# Model Detail — Performance / Benchmarks / Pricing / Uptime / API

## A. Performance
### Goal
Tổng hợp tốc độ/chất lượng ở mức thực dụng.

### Suggested blocks
- latency summary card
- throughput summary card
- provider performance distribution chart
- narrative note on trade-off

## B. Benchmarks
Public snippets indicate `Benchmarks` appears as its own section on some model pages.

### Blocks
- benchmark categories grid
- score cards
- benchmark source note
- compare against siblings CTA

### Missing data
- keep section visible
- show `Not enough benchmark data yet` or equivalent

## C. Pricing [VERIFIED]
### Route
`/:provider/:model/pricing`

### Blocks
- sticky price hero with canonical price numbers
- per-unit line items:
  - input tokens
  - output tokens
  - web search if applicable
  - images / request / cache read if applicable
- effective pricing across providers over recent time window
- pricing tiers / long-context tier note if applicable
- CTA to API example / compare

### Important
Pricing section must be indexable and independently shareable.

## D. Uptime [VERIFIED]
### Route
`/:provider/:model/uptime`

### Blocks
- uptime summary
- provider split chart
- recent incident/recovery note
- note explaining routing/fallback behavior
- mention Endpoints API/programmatic uptime access

### Empty case
- `Not enough data to display yet` rather than blank chart

## E. Activity
### Blocks
- token chart over time
- prompt/completion/reasoning breakout
- recent usage trend
- CTA into rankings or compare

## F. API [VERIFIED]
### Route
`/:provider/:model/api`

### Required elements
- code language tabs
- copy buttons
- API key auth reminder
- current model ID prefilled
- example request/response
- optional secondary inner tabs like `parameters`
- note on OpenAI-compatible usage and optional OpenRouter headers for leaderboard attribution

### Language tabs
- `@openrouter/sdk`
- `openai-python`
- `python`
- `typescript`
- `openai-typescript`
- `curl`

Not every model page must show all labels exactly this way, but clone should support a code-sample tab strip of this density.
