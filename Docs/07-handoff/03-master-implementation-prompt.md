# Master Implementation Prompt

Bạn đang implement một bản clone của openrouter.ai theo bộ docs `OpenRouter_Clone_Docs_v3_deep`.

## Yêu cầu bắt buộc
- clone lại IA, routing, shell, CTA, content zones, dark visual direction và behavior parity gần nhất có thể
- không được tự lược bỏ route hoặc gộp nhiều page vào một page generic
- model detail phải hỗ trợ section-level routes như pricing/uptime/api
- docs shell phải có 3 top-level trees: Docs, API Reference, SDK Reference
- authenticated app phải có keys, credits, activity, logs, observability, preferences/org
- mọi table/list cần loading/empty/error states
- mọi filter/sort/search chính cần deep-link qua URL

## Thứ tự làm việc
1. dựng routing và layout shells
2. dựng reusable components
3. dựng public discovery pages
4. dựng model detail family
5. dựng authenticated workspace pages
6. hoàn thiện presets/guardrails/management keys

## Constraints
- giữ copy gần source nhất có thể khi là public parity copy
- dùng dữ liệu mock nhưng contract phải khớp `06-implementation/06-data-contracts.md`
- không tạo admin console trước khi client parity đủ ổn

## Định nghĩa hoàn thành
- pass `07-handoff/02-qa-parity-checklist.md`
- không còn trang placeholder mơ hồ kiểu “coming soon” trên các route chính
