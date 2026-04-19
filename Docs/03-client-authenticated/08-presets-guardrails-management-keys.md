# Presets, Guardrails, Management API Keys

## Why these must exist in clone
Public docs describe these as web-app-managed or API-managed product surfaces, not hidden enterprise-only abstractions.

## A. Presets
### Confirmed concepts
- web app used to create/manage presets
- presets encapsulate model selection, routing, system prompt, generation params, inclusion/exclusion rules

### Suggested page layout
- presets list
- create preset CTA
- preset editor form:
  - name
  - description
  - model or fallbacks
  - provider routing rules
  - system prompt
  - temperature/top_p/max tokens
  - inclusion/exclusion provider list

## B. Guardrails
### Confirmed concepts
- spending limits
- restrict model access
- enforce data policies
- assign to API keys and organization members
- full CRUD + assignment APIs exist

### Suggested page layout
- guardrails table
- detail editor
- assignment tabs: Keys / Members
- bulk assign and unassign flows

## C. Management API Keys
### Confirmed concepts
- create separate management key
- cannot be used for completion endpoints
- used for admin operations like API key management

### Suggested page layout
- management key list
- create new key CTA
- use case callouts
- copy/revoke actions

## D. Rotation helper flow
Because docs explicitly describe rotation strategy, clone should include either:
- rotation wizard, or
- docs-style helper panel on keys page
