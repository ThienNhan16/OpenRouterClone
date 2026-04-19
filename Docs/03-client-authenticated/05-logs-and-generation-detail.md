# Logs & Generation Detail

## Route
`/logs`

## Dependency
Logs content detail only useful when Input & Output Logging is enabled.

## Core list page
### Columns / cards
- timestamp
- model
- provider
- cost
- token counts
- status
- creator / key [when org context]

## Generation detail drawer/page
Docs explicitly mention:
- click a generation in list
- open generation detail view
- switch between `Prompt` and `Completion` tabs
- view metadata including model, provider, token counts, cost

## Required detail layout
1. metadata header
2. tab strip: Prompt / Completion
3. raw content viewer
4. JSON/raw toggle [PROPOSED-PARITY]
5. copy/export actions

## Visibility rules
- only generations after logging enabled have stored prompt/completion content
- for organizations, only admins can view stored content
- metadata may exist even when content is absent

## States
- logging disabled CTA to Observability
- content unavailable for older generations
- redacted/missing content
- empty no logs yet
