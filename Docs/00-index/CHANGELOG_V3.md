# Changelog từ v2 -> v3 Deep

## Nâng cấp chính
- tách `route inventory` thành `public route ledger`, `authenticated route ledger`, `query param ledger`, `URL patterns`
- thay `model-detail.md` bằng 5 file riêng: route/tab matrix, overview, playground, providers, performance/pricing/uptime/api
- thay `docs tree mẫu` bằng docs tree gần đầy đủ theo public `llms.txt`
- bổ sung page template cho docs articles
- làm rõ apps categories và rankings categories
- làm rõ support center FAQ categories và các action chính
- bổ sung implementation docs cho analytics events, SEO metadata, layout grid, spacing
- thêm build handoff dạng task template cho từng route

## Những khoảng mờ vẫn còn giữ boundary
- chatroom authenticated full UI không thể xác minh toàn bộ từ public source
- admin internal console thật không public, vẫn để ở dạng `[ADMIN-PROPOSED]`
- visual token chính xác tới pixel/color hex cần đo từ live UI trong browser có ảnh/screenshot; bộ docs này đã mô tả theo level đủ để clone gần đúng và khóa behavior/UI composition
