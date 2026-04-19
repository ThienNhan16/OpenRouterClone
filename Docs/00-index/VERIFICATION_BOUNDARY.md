# Verification Boundary

## Public surfaces đã xác minh được
- top nav, footer, homepage hero/metrics/CTA
- models browser, providers, compare, rankings, apps category pages
- pricing, enterprise, support, company footer pages
- docs shell: Docs / API Reference / SDK Reference
- docs article headings, on-page TOC, broad tree structure
- model detail URL examples và một số section routes như `/pricing`, `/uptime`, `/api`, `/overview`
- authenticated existence và behavior mô tả qua docs/support cho: API keys, credits, activity, logs, observability, organizations, management keys, presets, guardrails

## Public surfaces chưa thể xác minh 100%
- full chatroom authenticated left-sidebar / conversation controls / shortcuts
- exact order of every hidden toggle inside signed-in settings
- internal data admin console

## Rule cho team triển khai
- Khi có xung đột giữa docs này và live public site: ưu tiên live public site cho public client.
- Khi có xung đột giữa docs này và behavior cần thiết để vận hành clone: ưu tiên behavior vận hành ổn định nhưng phải giữ surface parity.
- Không được tự thêm product concepts lớn không có trong public OpenRouter nếu chưa tách namespace riêng.
