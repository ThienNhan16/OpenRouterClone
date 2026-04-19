# Model Detail — Providers

## Goal
Cho user thấy model này hiện được route qua những provider nào và khác nhau ra sao.

## Intro copy
Nên giải thích 1 câu gần tinh thần gốc: OpenRouter routes requests to the best providers able to handle prompt size and parameters, with fallbacks to maximize uptime.

## Main table/list
### Required columns
- Provider
- Region / country [if available]
- Availability / status
- Uptime
- Latency
- Throughput
- Policy badges
- Supports params / capability notes
- Action

### Policy badges
- No training
- ZDR
- BYOK
- Moderation required

### Actions
- view provider page
- pin/provider preference helper
- compare provider economics [optional]

## Filters and sorting
- sort by price
- sort by latency
- sort by throughput
- sort by uptime
- show only ZDR
- show only BYOK

## Row expand state
Expanding a row can reveal:
- supported parameters delta
- max context handled by that provider
- region / residency notes
- fallback eligibility

## Empty data behavior
If exact numeric stats unavailable, keep provider visible and mark metric cell as `—` with tooltip `data unavailable`.
