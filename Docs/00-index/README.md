# OpenRouter Clone Docs v3 Deep Spec

Phiên bản này là vòng làm sâu thêm 1 bước so với `v2`.

## Mục tiêu
Bộ docs này không còn dừng ở mức route inventory và block-level spec, mà đi thêm xuống các lớp sau:
- route pattern thật hơn ở model pages và authenticated surfaces
- secondary tabs / query params / open-state / collapse-state
- table columns, card anatomy, CTA inventory, row actions, empty states
- docs sidebar gần đầy đủ theo public docs tree hiện tại
- page template để team FE có thể clone đúng shell, layout, spacing, interaction
- handoff templates để chia task cho AI coder / FE / QA

## Cách đọc bộ docs
1. Bắt đầu từ `01-discovery/*` để nắm route, URL pattern, query params.
2. Đọc `02-client-public/*` để clone public surface.
3. Đọc `03-client-authenticated/*` để clone dashboard/workspace.
4. Đọc `04-docs-reference/*` để dựng docs shell + nav tree + article template.
5. Đọc `06-implementation/*` để chuẩn hoá component/state/analytics/SEO.
6. Đọc `07-handoff/*` để chia sprint và ép AI coder làm đúng spec.

## Mức độ tin cậy
- `[VERIFIED]`: xác minh được từ public site/docs/support/redirect/search snippet.
- `[INFERRED]`: suy luận hợp lý từ URL, snippet, docs mô tả, hành vi phổ biến của site.
- `[ADMIN-PROPOSED]`: đề xuất backoffice để clone vận hành được, không khẳng định đó là internal admin thật của OpenRouter.

## Những gì bản v3 deep làm rõ hơn so với v2
- model detail dùng route segment theo section, không chỉ tab UI
- docs sidebar bung gần đầy đủ từ `docs/llms.txt`
- authenticated areas có flow rõ hơn: keys, credits, activity, logs, observability, org, management keys, presets, guardrails
- apps/rankings có category tree cụ thể hơn
- page-level anatomy chi tiết hơn: filter bar, table columns, row action, empty state, sticky behavior, responsive rules
- implementation layer có analytics event map, SEO metadata map, task templates

## Output mong muốn cho team
Sau khi đọc xong bộ docs này, team có thể:
- dựng lại IA và routing parity
- chia component library theo shell/list/detail/form/modal
- code từng page mà không phải tự đoán card nào có field gì
- test parity theo checklist route/state/CTA/content
