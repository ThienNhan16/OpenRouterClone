# Observability

## Route
`/workspaces/default/observability`

## Features confirmed
- Input & Output Logging
- Broadcast

## A. Input & Output Logging
### Confirmed behavior
- toggle in Observability settings
- private storage of prompts/completions
- visible later in Logs
- beta label
- org admins only can view/toggle for org
- EU-routed requests skip this logging
- storage retained minimum 3 months unless deletion requested

### Required UI block
- feature card
- toggle
- short explanation
- privacy note
- link to Logs
- admin-only badge when in org context

## B. Broadcast
### Confirmed behavior
- enable broadcast toggle
- add one or more destinations
- automatically send traces to external observability platforms
- admin-only for org context

### Required UI block
- master toggle
- destination list
- add destination modal
- per-destination edit/delete/test action

## Compare blocks
Observability page should include side-by-side conceptual explanations:
- Input & Output Logging vs Broadcast
- Input & Output Logging vs OpenRouter using inputs/outputs discount setting

## Suggested destinations table [PROPOSED-PARITY]
- destination name
- platform type
- status
- last delivery
- actions
