# Model Detail — Playground

## Goal
Cho phép thử model ngay tại context model detail.

## Layout
### Desktop
- left/main: conversation area
- right: settings panel

### Mobile
- composer + response area first
- settings in bottom sheet or collapsible drawer

## Composer block
- model pre-selected and locked to current page model
- messages area
- textarea with multiline autosize
- attach/insert controls for multimodal capable models [INFERRED]
- send button
- stop generation button while streaming

## Settings panel
Required settings where supported:
- temperature
- max tokens
- top_p
- reasoning effort
- stream toggle [optional if default on]
- tools toggle / tool schema attach
- structured output schema toggle
- provider preference preset select [INFERRED]

## Advanced collapsibles
- system prompt
- provider routing preferences
- headers/app attribution helper [INFERRED]
- JSON output schema

## Output area
- streaming text
- citations/tool calls if returned
- token usage / cost estimate
- copy response
- retry / regenerate

## States
- idle empty with sample prompts
- generating
- stopped by user
- success
- upstream error
- auth required / missing credits

## Clone parity note
Playground should feel like a scoped version of Chat, not a totally different UI. It is a “test this model here” surface.
