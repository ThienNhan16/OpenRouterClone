# Public Route Ledger

## Global product routes [VERIFIED]
- `/`
- `/models`
- `/chat`
- `/rankings`
- `/apps`
- `/providers`
- `/compare`
- `/pricing`
- `/enterprise`
- `/enterprise/form`
- `/docs`
- `/sdk`
- `/support`
- `/about`
- `/announcements`
- `/careers`
- `/privacy`
- `/terms`
- `/data`
- `/state-of-ai`
- `/works-with-openrouter`
- `/labs`
- `/labs/fusion`

## Model detail route family [VERIFIED + INFERRED]
Canonical model slug pattern observed:
- `/:providerSlug/:modelSlug`

Observed section patterns:
- `/:providerSlug/:modelSlug/overview`
- `/:providerSlug/:modelSlug/pricing`
- `/:providerSlug/:modelSlug/uptime`
- `/:providerSlug/:modelSlug/api`

Probable sibling sections inferred from page snippets and UI labels:
- `/:providerSlug/:modelSlug/playground`
- `/:providerSlug/:modelSlug/providers`
- `/:providerSlug/:modelSlug/performance`
- `/:providerSlug/:modelSlug/benchmarks`
- `/:providerSlug/:modelSlug/apps`
- `/:providerSlug/:modelSlug/activity`

Optional states:
- `/:providerSlug/:modelSlug?tab=...`
- `/:providerSlug/:modelSlug/<section>?tab=parameters`

## Compare / collection / app routes
- `/compare`
- `/collections/:collectionSlug` [INFERRED collection surface exists because free-model collection page is public]
- `/apps/category/:topCategory`
- `/apps/category/:topCategory/:subCategory`

## Company/support routes
- `/support`
- `/about`
- `/announcements`
- `/careers`
- `/privacy`
- `/terms`
- `/state-of-ai`
- `/works-with-openrouter`
- `/data`

## Auth routes
- `/sign-in`
- `/sign-up`
- `/auth/*` callback/redirect surface [VERIFIED existence]

## Canonicality rules cho clone
- Giữ route public y hệt source nếu có thể.
- Nếu app nội bộ cần namespace khác, phải cấu hình alias và canonical URL trỏ về public parity route.
