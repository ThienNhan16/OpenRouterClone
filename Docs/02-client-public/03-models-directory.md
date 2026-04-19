# Models Directory

## Route
`/models`

## Purpose
Central catalog để tìm, lọc, sort và mở model detail.

## Page anatomy
1. page title + short explainer
2. sticky filter/sort/search bar
3. modality counters or filter chips
4. results list/grid
5. compare tray / compare CTA
6. pagination or infinite load [INFERRED]

## Observed filters/sorts [VERIFIED from indexed snippets]
### Sort options
- Newest
- Top Weekly
- Pricing: Low to High
- Pricing: High to Low
- Context: High to Low
- Throughput: High to Low
- Latency: Low to High

### Modality counters
- Text
- Image
- Embeddings
- Audio
- Video

### Search
- free text query via `q`

## Additional filters inferred from product/docs
- provider/lab
- free only / variant filters
- supported parameters (tools, structured outputs, reasoning, vision, audio, image generation)
- context window range
- privacy/policy badges (ZDR, no training, BYOK)

## List rendering modes
### Default mode
- dense card list with key metadata visible above the fold

### Optional table mode [INFERRED]
- when power users need sortable numeric columns

## Model card content requirements
- model name
- provider/lab slug
- release date if available
- context length
- pricing summary
- short description
- badges / categories / capabilities
- usage signal (weekly usage / rankings / trend if available)
- CTA: open detail
- compare toggle/select

## Compare behavior
- multi-select compare tray appears after first selection
- sticky bottom tray on desktop
- compact pill tray on mobile
- `Compare` disabled until minimum 2 models selected

## States
- initial skeleton
- search no result
- filter no result with reset filters CTA
- API error with retry
- partial data warning when metric unavailable
