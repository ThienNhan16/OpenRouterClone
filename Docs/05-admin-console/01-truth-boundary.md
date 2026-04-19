# Admin Console Truth Boundary

## Important
Public OpenRouter surface không công bố internal admin thật. Phần này là `[ADMIN-PROPOSED]` để clone của bạn có đủ control plane vận hành.

## Mục tiêu admin clone
- quản lý users/workspaces/orgs
- duyệt providers/models/pricing/routing
- quan sát incidents/jobs/logging/support tickets
- phát hành announcements/content/feature flags
- audit actions

## Design rule
Admin không cần clone pixel-perfect OpenRouter public UI. Mục tiêu là vận hành parity, không phải public parity.
