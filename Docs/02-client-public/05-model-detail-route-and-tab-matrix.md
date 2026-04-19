# Model Detail Route & Tab Matrix

## Canonical route
`/:providerSlug/:modelSlug`

## Section routes to support
| Section | Route | Status |
|---|---|---|
| Overview | `/:provider/:model/overview` | [VERIFIED] |
| Playground | `/:provider/:model/playground` | [INFERRED strong] |
| Providers | `/:provider/:model/providers` | [INFERRED strong] |
| Performance | `/:provider/:model/performance` | [INFERRED] |
| Benchmarks | `/:provider/:model/benchmarks` | [VERIFIED via snippet labels] |
| Pricing | `/:provider/:model/pricing` | [VERIFIED] |
| Apps | `/:provider/:model/apps` | [INFERRED strong] |
| Activity | `/:provider/:model/activity` | [INFERRED strong] |
| Uptime | `/:provider/:model/uptime` | [VERIFIED] |
| API | `/:provider/:model/api` | [VERIFIED] |
| Model Weights | conditional | [VERIFIED conditional] |

## Top header area
- model display name
- canonical slug
- released date
- knowledge cutoff if available
- context length
- short description
- warning banners (deprecated, replacement available)
- external links (blog/GitHub/license/model weights) when applicable
- primary CTA: Chat
- secondary CTA: Compare

## Section switcher behavior
- sticky under hero on desktop
- horizontal scroll on mobile
- current section highlighted
- route change updates title/meta/canonical URL

## Secondary tab/query state
Observed example:
- `?tab=parameters`

Clone requirement:
- support inner tab state per section, especially for API snippets / parameter reference / sample languages

## Conditional labels around the tab rail
Observed in snippets:
- `Standard`
- `Model weights`
These may render as pill/toggles/adjacent tabs depending model type.

## Critical caveat
Model pages are not just “one page with hidden tabs”. Clone must support **SEO-friendly section routes** for indexable pages such as Pricing and Uptime.
