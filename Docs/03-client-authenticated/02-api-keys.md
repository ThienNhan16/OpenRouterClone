# API Keys

## Routes
- `/settings/keys`
- `/workspaces/default/keys`
- workspace/org key pages by alias

## Functional scope [VERIFIED from docs/support]
- create API key
- name API key
- optionally set credit limit/caps
- use key for Bearer auth
- separate keys per environment
- activity logs by key
- management API keys exist separately

## Page anatomy
1. header + intro
2. key summary cards
3. keys table
4. create key CTA
5. row action menu

## Keys table columns
- key name
- prefix/hash (masked)
- created at
- limit / reset policy
- last used
- status
- actions

## Row actions
- reveal/copy once at creation
- edit name
- update limit/reset
- disable/delete
- inspect usage/activity

## Modals
### Create Key
- name
- optional limit
- optional reset cadence (daily/weekly/monthly) [INFERRED from management key use cases]
- confirm

### Delete Key
- destructive confirmation
- warn about production downtime

## Critical UX rules
- full secret only shown at creation time
- masked representation afterward
- success banner includes copy action
- table supports many keys without visual clutter
