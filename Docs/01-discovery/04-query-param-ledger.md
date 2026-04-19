# Query Param Ledger

## Global/common
- `q` = search query
- `o` = sort key (observed on `/models?o=pricing-high-to-low`)
- `ref` = attribution/referral (observed on sign-up / enterprise form)
- `redirect_url` = auth return target [INFERRED common auth pattern]

## Models directory
- `q` search models
- `o` sort
- `category` filter by category or marketing preset [observed in indexed URL]
- `supported_parameters` feature filter [docs mention e.g. tools]
- `output_modalities` modality filter via API/docs, mirrored in UI conceptually

## Model detail
- `tab` secondary tab state, observed at least with `tab=parameters`
- provider/section-specific filters [INFERRED]

## Activity / logs
- timeframe (`1h`, `1d`, `1m`, `1y`) [conceptual; actual serialization may vary]
- grouping by `model`, `api_key`, `creator`
- export type `csv` or `pdf` triggered from menu, may not be persisted in URL

## Apps / rankings
- category path segment as primary taxonomy
- metric switch `Tokens / Requests / Today` may be local state or query param [INFERRED]

## Clone requirement
- mọi filter/sort/search quan trọng phải deep-link được trong URL
- refresh page phải giữ state filter đang chọn
- copy URL phải mở lại đúng view
