# Source of Truth & Verification

## Thứ tự ưu tiên nguồn khi clone
1. **Live public routes** của OpenRouter cho shell, IA, CTA, copy, footer, route naming.
2. **Public docs/support pages** cho behavior, settings, dashboard features và text description.
3. **Public model page snippets** cho section names, URL pattern, section labels.
4. **Suy luận có kiểm soát** chỉ khi public source đã cho đủ dấu vết nhưng không render ra hết.

## Snapshot assumptions
- Site hiện có top nav core: `Models / Chat / Rankings / Apps / Enterprise / Pricing / Docs`.
- Footer chia 4 nhóm: Product / Company / Developer / Connect.
- Docs shell có 3 vùng điều hướng lớn: `Docs`, `API Reference`, `SDK`.
- Model pages có section-level routes, không chỉ client-side tabs.

## Quy ước ghi nhãn trong bộ docs
- `[VERIFIED]`: có bằng chứng public trực tiếp.
- `[INFERRED]`: có bằng chứng gián tiếp đủ mạnh.
- `[PROPOSED-PARITY]`: không thấy explicit nhưng cần để đạt parity UX/hệ vận hành.
- `[ADMIN-PROPOSED]`: đề xuất admin backoffice.

## Quy tắc triển khai
- Không cố “sáng tạo lại” IA; clone giữ naming gần source nhất có thể.
- Không đổi route slug public trừ khi buộc phải alias.
- Không gom các page nhiều chức năng vào 1 page generic; phải giữ section/page boundary.
- Các toggle privacy/observability/keys cần tách bạch vì docs public nhấn mạnh đây là setting độc lập.
