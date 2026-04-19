# Authenticated Route Ledger

## Confirmed/linked surfaces [VERIFIED via support/docs/sign-in redirects]
- `/settings/preferences`
- `/settings/credits`
- `/settings/keys` -> redirect or alias to workspace keys
- `/activity`
- `/logs`
- `/workspaces/default/keys`
- `/workspaces/default/settings`
- `/workspaces/default/observability`

## Additional authenticated surfaces strongly implied by docs [INFERRED]
- `/workspaces/:workspaceSlug/keys`
- `/workspaces/:workspaceSlug/settings`
- `/workspaces/:workspaceSlug/observability`
- `/management-keys` or `/settings/management-keys`
- `/presets`
- `/guardrails`
- `/organizations/:orgId/members`
- `/organizations/:orgId/invites`

## Access model
- personal context + organization context switcher [VERIFIED in org docs wording]
- some settings admin-only when organization context is active
- logs content visibility admin-only when org logging enabled

## Suggested clone routing policy
### Personal context
- `/app/personal/keys`
- `/app/personal/credits`
- `/app/personal/activity`
- `/app/personal/logs`

### Workspace alias for parity
- expose aliases matching OpenRouter style:
  - `/workspaces/default/keys`
  - `/workspaces/default/settings`
  - `/workspaces/default/observability`

### Organization context
- `/app/org/:orgSlug/keys`
- `/app/org/:orgSlug/activity`
- `/app/org/:orgSlug/logs`
- `/app/org/:orgSlug/members`
- `/app/org/:orgSlug/guardrails`

## Guard rule
UI copy nên dùng “workspace”, “organization”, “settings”, “observability”, “activity”, “logs” đúng ngữ nghĩa gốc, không đổi thành dashboard/general analytics nếu không có lý do product mạnh.
