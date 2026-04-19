# Compare

## Route
`/compare`

## Purpose
So sánh nhiều model theo metric định lượng.

## Verified details
- title: AI Model Comparison
- intro: compare by benchmarks, price, context length, and other features
- visible multi-add UI (`Select a model`, `Add model`)

## Page anatomy
1. compare slot strip (2–N slots)
2. model search/select dialog
3. comparison matrix
4. sticky mobile summary strip

## Matrix sections
- overview
- price
- context length
- modalities
- supported parameters
- latency
- throughput
- uptime
- benchmark-related stats

## Interaction rules
- minimum 2 selected models
- add/remove slot without full page reload
- URL shareable with selected model slugs
- table column headers sticky horizontally on desktop

## Mobile behavior
- each metric becomes accordion section
- slot switcher at top
- only 1–2 columns visible at a time with swipe/segmented control
