# URL Patterns & Segments

## Model pages
### Canonical detail pattern
`/:providerSlug/:modelSlug`

### Section segments
- `/overview`
- `/playground`
- `/providers`
- `/performance`
- `/benchmarks`
- `/pricing`
- `/apps`
- `/activity`
- `/uptime`
- `/api`

### Why this matters
Bản v2 mô tả model detail như 1 page đa-tab. Bản v3 khóa lại rằng clone nên hỗ trợ **section-level routes**, vì public snippets cho thấy OpenRouter index từng section model riêng biệt.

## Apps taxonomy pattern
- `/apps/category/:category`
- `/apps/category/:category/:subcategory`

## Docs taxonomy pattern
- `/docs/<article>`
- `/docs/guides/<group>/<article>`
- `/docs/api/reference/<article>`
- `/docs/api/api-reference/<group>/<endpoint-article>`
- `/docs/sdks/<sdk>/<article>`

## Auth/settings patterns
- `/settings/<section>` legacy-friendly
- `/workspaces/:workspaceSlug/<section>` workspace-native

## Clone routing recommendation
- Public: giữ canonical route giống source.
- Internal app: cho phép alias route cũ -> route chuẩn.
- SEO: model sections nên có canonical riêng, title/meta riêng.
