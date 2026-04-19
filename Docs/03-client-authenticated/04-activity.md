# Activity

## Route
`/activity`

## Core purpose [VERIFIED]
Dashboard tổng hợp usage/cost/request volume.

## Metrics confirmed in docs
- Spend
- Tokens
- Requests

## Controls confirmed in docs
### Time periods
- 1 Hour
- 1 Day
- 1 Month
- 1 Year

### Group by
- Model
- API Key
- Creator (organization member)

### Export
- options dropdown at top right
- export CSV
- export PDF
- detailed export after opening a specific metric

## Page anatomy
1. header + filters
2. metric cards row
3. main chart
4. grouped breakdown table
5. export menu

## Breakdown table columns
- selected grouping entity
- spend
- prompt tokens
- completion tokens
- reasoning tokens (if shown)
- requests
- trend

## Interaction detail
- click metric card -> expand into detailed breakdown
- exported summary includes all three metrics
- exported detail is scoped to selected metric + grouping + time range

## Notes
- estimated BYOK spend should be visually marked as estimate
- reasoning tokens are included in completion billing but shown separately for insight
