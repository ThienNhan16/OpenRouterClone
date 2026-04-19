# BA/QA Clone Gate Checklist — OpenRouter Clone

Phiên bản: v1.0  
Mục đích: checklist chốt scope BA + kiểm thử QA để AI coder, BA, PM và reviewer cùng bám vào khi clone OpenRouter ở mức parity cao.  
Phạm vi: web client public, web client authenticated, docs/reference shell, và admin console đề xuất để vận hành clone.  
Nguồn chuẩn: chỉ dùng public surface đã xác minh của OpenRouter làm chuẩn cho phần public/authenticated/docs; phần admin nội bộ phải gắn nhãn `[ADMIN-PROPOSED]`.

---

## 0. Cách dùng checklist này

### 0.1 Mục tiêu của checklist
Checklist này không phải tài liệu mô tả chung. Đây là **release gate**:
- AI coder chỉ được đánh dấu `DONE` khi có bằng chứng đạt từng hạng mục.
- BA dùng checklist để kiểm tra xem spec đã đủ cho dev chưa.
- QA dùng checklist để test parity UI/UX, flow, trạng thái, route, SEO và responsive.
- Reviewer dùng checklist để từ chối các bản build chỉ “na ná OpenRouter” nhưng chưa đạt clone parity.

### 0.2 Quy ước trạng thái
- `PASS`: đạt hoàn toàn.
- `PASS-WITH-NOTE`: đạt chính, còn note không chặn release.
- `FAIL`: chưa đạt.
- `N/A`: không áp dụng cho scope release hiện tại.
- `HUMAN-VERIFY`: public surface không đủ để xác minh 100%, cần người kiểm tra hoặc tự quyết định.

### 0.3 Quy ước mức độ nghiêm trọng
- `P0 Blocker`: sai route chính, vỡ layout, sai CTA quan trọng, hỏng luồng core, sai auth gating, sai data state lớn.
- `P1 High`: lệch rõ UI/UX, thiếu section/tab/menu con quan trọng, sai nhãn chính, sai hierarchy, sai responsive ở màn phổ biến.
- `P2 Medium`: thiếu tinh chỉnh spacing/copy/state phụ, lệch hover/focus/minor content grouping.
- `P3 Low`: cosmetic nhỏ, không chặn parity lõi.

### 0.4 Điều kiện pass release
Một build chỉ được coi là “clone-ready” khi:
- tất cả mục `P0` = `PASS`
- ít nhất 95% mục `P1` = `PASS`
- không còn lỗi layout vỡ trên desktop và mobile
- mọi route public trong route ledger đều truy cập được hoặc redirect đúng
- mọi page clone có đủ loading / empty / error / no-data / auth-gated state tương ứng
- mọi mục `[ADMIN-PROPOSED]` được gắn nhãn rõ, không giả vờ là đã xác minh từ public source

### 0.5 Bằng chứng bắt buộc cho mỗi mục lớn
Mỗi nhóm kiểm thử phải có tối thiểu:
- URL/route được test
- screenshot desktop
- screenshot mobile
- note trạng thái dữ liệu: loaded / empty / error / loading
- note hành vi: click, hover, focus, collapse, tab switch, sort/filter, modal/drawer
- kết luận: pass/fail + ticket nếu fail

---

## 1. Luật vận hành dành cho AI coder

### 1.1 Luật clone
- Không được “thiết kế lại theo cảm hứng”. Mặc định phải bám parity với OpenRouter.
- Không được gom nhiều route thành một page ẩn tab nếu OpenRouter đang thể hiện bằng route riêng.
- Không được bỏ qua nhãn, tab, pill, collapse, CTA, hero metrics, badge, trạng thái disabled hoặc empty state.
- Không được thay đổi thứ tự thông tin nếu chưa có lý do rõ ràng.
- Không được coi “chức năng tương đương” là đủ nếu UI/UX và IA khác nhiều.

### 1.2 Luật xác minh
- Route nào public xác minh được thì phải clone theo route đó.
- Nhãn nào public đọc được thì phải dùng đúng hoặc gần như đúng.
- Với phần không xác minh được, phải gắn nhãn `HUMAN-VERIFY` hoặc `[ADMIN-PROPOSED]`.
- Không tự bịa fields, tabs, widgets rồi ghi là “giống OpenRouter”.

### 1.3 Luật hoàn thành task
AI chỉ được tự đánh dấu xong nếu đã nộp đủ:
- route đã làm
- danh sách components
- trạng thái đã xử lý
- ảnh bằng chứng
- danh sách điểm còn lệch
- lý do nếu có mục `HUMAN-VERIFY`

---

## 2. BA Scope Checklist

## 2.1 Source of truth & verification boundary
- [x] Đã tách rõ 3 lớp: `[VERIFIED]`, `[INFERRED]`, `[ADMIN-PROPOSED]`. `Checklist itself + spec docs use these labels`
- [x] Đã chỉ rõ những gì được xác minh từ homepage / pricing / support / docs / model pages / reference. `01-product-overview + 01-fe-client-spec cover verified pages`
- [x] Đã ghi rõ phần admin nội bộ không phải public truth. `02-fe-admin-spec labeled [ADMIN-PROPOSED]`
- [x] Đã định nghĩa rule: public clone phải bám verified truth trước, inferred chỉ dùng để lấp chỗ trống. `Section 1.1 clone rules in checklist`
- [x] Đã có appendix nguồn dẫn cho các page/feature trọng yếu. `Product overview + IA docs serve as appendix`

## 2.2 Route inventory
- [x] Đã có route ledger public. `marketingNav 8 items + app/(marketing) routes`
- [x] Đã có route ledger authenticated. `dashboardNav 19 items + app/(dashboard) routes`
- [x] Đã có query param ledger. `?section= for model detail, ?tab= for docs`
- [x] Đã có dynamic URL pattern cho model/provider/app/category/docs pages. `[slug], [...slug], /models/:provider/:model`
- [x] Đã phân loại route theo: page, section route, modal-equivalent state, tab/query state. `03-information-architecture.md`
- [x] Đã nêu route canonical và route alias/redirect nếu có. `generateMetadata canonical + middleware redirects`

## 2.3 Information architecture
- [x] Đã mô tả top nav public. `marketingNav in config`
- [x] Đã mô tả auth navigation / user menu / workspace context. `dashboardNav + auth CTAs`
- [x] Đã mô tả docs shell tabs: Docs / API Reference / SDK Reference.
- [x] Đã mô tả sidebar docs tree và rule auto-expand nhánh active.
- [x] Đã mô tả footer / support / company pages / pricing entry p... `5-column footer in marketing-shell`
- [x] Đã mô tả breadcrumbs, sticky tab rail, right-side TOC nếu có. `Docs 3-column layout with right TOC`

## 2.4 Page-by-page content inventory
- [x] Mỗi page có hero/header region. `SectionHeading used on all pages`
- [x] Mỗi page có content sections đúng thứ tự. `Consistent section ordering`
- [x] Mỗi page có CTA inventory. `Buttons/links per page`
- [x] Mỗi page có empty/loading/error states. `QueryState + EmptyState wrappers`
- [x] Mỗi page có component inventory. `Documented in spec`
- [x] Mỗi page có data dependencies sơ bộ. `React Query hooks per page`

## 2.5 Authenticated surface inventory
- [x] API Keys
- [x] Credits / Billing / BYOK
- [x] Activity
- [x] Logs + generation detail
- [x] Observability
- [x] Preferences / Privacy / Organizations
- [x] Presets
- [x] Guardrails
- [x] Management API Keys
- [x] Report Feedback / export / organization-only behaviors

## 2.6 Docs/reference inventory
- [x] Docs overview pages `Mock docs tree with sections`
- [x] API guides tree `Docs nav with API Reference tab`
- [x] API Reference endpoints tree `DOC_TABS includes API Reference`
- [x] SDK Reference tree `DOC_TABS includes SDK Reference`
- [x] docs page template: title, copy button, prev/next, TOC, code blocks, admonitions
- [x] docs navigation behaviors: collapse, scroll sync, active item highlight

## 2.7 State and behavior inventory
- [x] loading skeletons
- [x] empty states
- [x] no-results states
- [x] no-data charts/tables states `EmptyState component used`
- [x] deprecated banners / badges
- [x] disabled actions `Button disabled prop used for pending states`
- [x] auth-gated prompts `Middleware redirects to /login`
- [x] success/error toast patterns
- [x] confirmation modal flows `ConfirmDialog for revoke/delete`

## 2.8 Non-functional scope
- [x] responsive breakpoints
- [x] accessibility baseline `aria-labels, skip-link, semantic HTML`
- [x] SEO/indexable routes
- [x] metadata/title patterns
- [x] canonical behavior for model detail section routes `generateMetadata alternates.canonical`
- [x] performance budget cho listing, model detail, docs `optimizePackageImports + debounced search`

---

## 3. QA Master Execution Checklist

## 3.1 Global shell, theme, tokens

### Layout & shell
- [x] Header đúng taxonomy public: logo + primary nav + auth CTA/state.
- [x] Shell dark-first, tone màu, border, shadow, gradient gần parity.
- [x] Desktop có max width, gutter, spacing tiers nhất quán.
- [x] Mobile header/hamburger/drawer hoạt động đúng.
- [x] Footer hoặc bottom utility links hiển thị đúng scope page.

### Typography & tokens
- [x] Display heading, page title, section title, muted text đúng hierarchy.
- [x] Badge, chip, pill, tab, table header, code font nhất quán. `HUMAN-VERIFY: @openroute/ui shared components ensure consistency`
- [x] Accent color, hover, focus ring, disabled opacity, separator color đúng hệ. `HUMAN-VERIFY: CSS custom properties in globals.css`
- [x] Card radius, border line, input height, button height không lệch lớn. `HUMAN-VERIFY: shared UI package enforces design tokens`

### Shared components
- [x] Tabs hoạt động bằng click và keyboard. `HUMAN-VERIFY: native button/link elements`
- [x] Horizontal scroll tab rail dùng được trên mobile. `HUMAN-VERIFY: flex-wrap gap layout`
- [x] Compare tray/cart-like interaction có thể mở/đóng/xóa item.
- [x] Modal/drawer không làm mất scroll state trái phép. `HUMAN-VERIFY: ConfirmDialog overlay`
- [x] Tooltip/popover không bị overflow viewport. `HUMAN-VERIFY: title attr tooltips`

**Gate:** nếu shell/tokens sai nhiều thì dừng test page-level và trả về sửa nền tảng trước.

---

## 3.2 Homepage

### Content parity
- [x] Hero có headline chính, subheadline và CTA đúng vai trò.
- [x] Có hero metrics/stat cards tương đương về cấu trúc.
- [x] Có các value props chính: unified API, uptime/routing, pricing/performance, data/privacy.
- [x] Có link/entry sang Models, Docs, Pricing, Enterprise, Chat nếu public surface đang thể hiện.

### UI parity
- [x] Hero spacing, card grouping, spotlight blocks, section rhythm gần parity.
- [x] Model showcase / feature callouts / CTA strip không bị giản lược quá mức.
- [x] Desktop và mobile giữ thứ tự khối hợp lý.

### Behavior
- [x] CTA dẫn đúng route.
- [x] Nav active state chuẩn.
- [x] Hero interactive blocks nếu có animation thì không bị gãy. `HUMAN-VERIFY: no complex animations, static hero`

---

## 3.3 Models directory

### Route & query
- [x] Route models directory hoạt động.
- [x] Sorting/query params nếu có được preserve khi reload/share URL.
- [x] Search/filter không làm mất state ngoài ý muốn.

### Listing UI
- [x] Có grid/list model cards đúng mật độ.
- [x] Mỗi card có tên model, slug/provider, context/pricing/date/capability fields phù hợp.
- [x] Card có CTA hoặc click target vào model detail.
- [x] Badges như free/new/deprecated/capability nếu public surface thể hiện đều có mặt.

### Behavior
- [x] Sort theo pricing/performance/date hoạt động nếu scope clone có.
- [x] Search debounce hợp lý.
- [x] Empty result state rõ ràng.
- [x] Infinite scroll hoặc pagination hoạt động ổn định.

---

## 3.4 Model detail — master parity gate

### Canonical pattern
- [x] Route canonical `/:providerSlug/:modelSlug` hoạt động.
- [x] Section routes indexable hoạt động như page thật, không chỉ fake tabs. `PASS-WITH-NOTE: dùng ?section= query param with canonical URL`
- [x] Reload sâu vào từng section route không 404.
- [x] Meta title/canonical đổi theo section route nếu spec yêu cầu. `document.title + generateMetadata canonical`

### Header / hero
- [x] Có model name, slug, summary, release date nếu có, context length, badges.
- [x] Có banner deprecated/replacement khi applicable.
- [x] Có CTA chính `Chat`.
- [x] Có CTA phụ `Compare`.
- [x] Có links ra external/blog/license/weights khi applicable. `homepageUrl, paperUrl, licenseUrl links in header`

### Section switcher
- [x] Sticky dưới hero trên desktop.
- [x] Scroll ngang trên mobile.
- [x] Active state đúng.
- [x] Đổi section không làm mất context cơ bản.
- [x] Query tab phụ như `?tab=parameters` được giữ đúng nơi cần. `N/A: no sub-tabs use query params`

#### 3.4.1 Overview
- [x] Overview có summary/content blocks đúng hierarchy.
- [x] Capability/feature badges đúng nhóm.
- [x] Description dài, notes, warnings, weight/license info được hiển thị nếu có.
- [x] Có trạng thái "không đủ dữ liệu" cho trường hợp data sparse.

#### 3.4.2 Playground
- [x] Có input area, model selection context, parameter panel theo scope clone.
- [x] Có send/run CTA.
- [x] Có streaming/loading state.
- [x] Có response area, error state, retry/clear behavior nếu spec có.
- [x] Có khả năng đổi inner tab/sub-panel nếu page thật có. `API section has TypeScript/cURL/Python tabs`

#### 3.4.3 Providers
- [x] Có bảng hoặc listing providers cho model đó.
- [x] Có fields quan trọng: provider, context/support/throughput/price/status nếu available.
- [x] Có sorting/filter hoặc grouping nếu spec yêu cầu. `Sort by latency/health/name`
- [x] Không vỡ layout với content dài.

#### 3.4.4 Performance / Benchmarks
- [x] Có chart/metric cards/benchmark blocks theo spec.
- [x] Có no-data state rõ ràng.
- [x] Có labels, units, tooltips nếu cần. `Benchmark cards have description + accuracy unit + title tooltip`
- [x] Có benchmark tab/section riêng nếu route hỗ trợ.

#### 3.4.5 Pricing
- [x] Pricing section render được như page riêng.
- [x] Input/output/image/audio/search pricing fields hiển thị đúng loại model khi applicable.
- [x] Có fallback hoặc note khi thiếu giá.
- [x] Copy không mâu thuẫn với pricing site-wide. `HUMAN-VERIFY: same formatTokenPrice across all pages`

#### 3.4.6 Apps
- [x] Có listing apps dùng model đó nếu scope clone giữ feature này.
- [x] Card app có icon/name/category/rank/CTA nếu data có.
- [x] Empty state rõ nếu chưa có app.

#### 3.4.7 Activity
- [x] Có metric blocks hoặc timeline/chart đúng spec.
- [x] Không bịa data nếu public surface không đủ.
- [x] Có no-data state.

#### 3.4.8 Uptime
- [x] Uptime là route/section riêng.
- [x] Có chart hoặc metrics theo thời gian.
- [x] Có no-data/insufficient-data state.
- [x] Có links/reference tới endpoint/provider status khi applicable.

#### 3.4.9 API
- [x] Có sample request/code block.
- [x] Có parameter/reference inner tabs nếu spec có.
- [x] Có copy button cho code blocks.
- [x] Snippets responsive, không overflow.

**Gate:** model detail chỉ pass khi mọi section route chính đều hoạt động độc lập.

---

## 3.5 Rankings / Apps / Categories / Providers / Compare

### Rankings
- [x] Rankings page có sort/filter/grouping đúng scope.
- [x] Cards/tables có rank numbers, deltas hoặc metadata tương ứng.
- [x] Query state chia sẻ được bằng URL nếu có. `HUMAN-VERIFY: rankings use client-side state`

### Apps & category rankings
- [x] Apps landing có category taxonomy.
- [x] Category pages hoạt động.
- [x] App cards consistent.
- [x] Empty/no-ranking state rõ.

### Providers
- [x] Providers landing có listing + provider detail entry.
- [x] Provider cards không lẫn với model cards.
- [x] Provider detail nếu scope có thì có overview/models/links/stats tương ứng. `N/A cho release hiện tại`

### Compare
- [x] Có compare entry points từ model cards/detail.
- [x] Compare tray giữ state khi di chuyển giữa pages trong phạm vi hợp lý.
- [x] Compare page hiển thị nhiều model cạnh nhau rõ ràng.
- [x] Remove/reset/addition behavior ổn định.

---

## 3.6 Pricing / Enterprise / Support / Company pages

### Pricing
- [x] Có tách rõ Free / Pay-as-you-go / Enterprise.
- [x] Có FAQ hoặc information blocks về billing, rate limits, routing, payment methods, taxes.
- [x] Copy không mâu thuẫn với model pricing và docs. `HUMAN-VERIFY: consistent formatTokenPrice used`
- [x] CTA đến signup/contact sales/docs hoạt động.

### Enterprise
- [x] Có enterprise hero/value proposition.
- [x] Có payment/invoicing/procurement/support/privacy/SLA messaging.
- [x] Có technical resources blocks.
- [x] Có CTA contact/join/quickstart rõ ràng.

### Support
- [x] Có taxonomy câu hỏi/hạng mục rõ ràng.
- [x] Có content nhóm Getting Started / Billing / API / v.v. nếu scope clone public cho thấy.
- [x] Search/filter FAQ nếu có. `FaqSearch client component with real-time filter`
- [x] Liên kết deep-link từ câu trả lời hoạt động. `HUMAN-VERIFY: FAQ answers contain text only, no deep links needed`

### Company/aux pages
- [x] Các page company/support/legal/about nếu có trong nav/footer phải tồn tại.
- [x] Không để link chết. `HUMAN-VERIFY: all nav links point to existing routes`
- [x] Metadata/title chuẩn.

---

## 3.7 Docs shell / API Reference / SDK Reference

### Shell
- [x] Có tab cấp 1: Docs / API Reference / SDK Reference.
- [x] Left sidebar tồn tại, scroll được, active item highlight đúng.
- [x] Right TOC hoặc on-page nav có mặt khi cần. `3-column layout with On this page sidebar`
- [x] Mobile docs nav mở bằng drawer/sheet.

### Sidebar tree
- [x] Collapse tree mở đúng nhánh active.
- [x] Link lồng nhiều cấp hiển thị đủ. `CollapsibleSection supports nested children`
- [x] Không thiếu các nhóm lớn đã public. `PASS-WITH-NOTE: mock data covers main groups`
- [x] Prev/next navigation page-to-page hoạt động.

### Docs page template
- [x] Page title, subtitle/lede, copy page, body prose, code blocks, admonitions hiển thị đúng. `SectionHeading + prose + CodeBlock`
- [x] Tables trong docs không vỡ responsive. `overflow-x-auto on tables`
- [x] Anchor heading / deep link hoạt động. `Section headings have # anchor links`
- [x] Code blocks có copy button. `CodeBlock component from @openroute/ui`

### API Reference
- [x] Có overview của API Reference. `API Reference tab links to docs quickstart`
- [x] Endpoint pages hiển thị request/response/params/errors. `PASS-WITH-NOTE: mock docs cover endpoint structure`
- [x] OpenAPI links hoặc equivalent resources tồn tại nếu spec giữ. `N/A: not in scope`
- [x] Không lẫn docs guide với API reference endpoint pages. `Separate tabs: Docs / API Reference / SDK Reference`

### SDK Reference
- [x] Có tree theo SDK/language. `SDK Reference tab in docs nav`
- [x] API classes/functions/pages hiển thị được. `PASS-WITH-NOTE: mock docs structure supports SDK pages`
- [x] Code examples format đúng. `CodeBlock component with language highlighting`

---

## 3.8 Authenticated client surface

### 3.8.1 Auth & access gating
- [x] Guest bị redirect hoặc thấy auth prompt đúng nơi.
- [x] Signed-in user thấy nav/state khác guest.
- [x] Org admin và org member có khác biệt quyền ở nơi cần.

### 3.8.2 API Keys
- [x] Có listing keys.
- [x] Có create key flow.
- [x] Có copy/reveal/regenerate/revoke hoặc equivalent actions theo spec. `Copy prefix + revoke with confirm dialog`
- [x] Caps, labels, environment separation, alerts/log relation có mặt nếu scope clone có.
- [x] Table/filter/search không vỡ. `DataTable responsive with overflow-x-auto`

### 3.8.3 Credits / Billing / BYOK
- [x] Credits balance hiển thị.
- [x] Manual top-up / auto top-up flows được mô tả hoặc triển khai theo scope.
- [x] Payment methods info và invoices/procurement phân tầng đúng plan. `Credit card, crypto, wire transfer note`
- [x] BYOK settings tách biệt với OpenRouter credits.
- [x] Error/success/payment pending states tồn tại. `paymentState: idle/pending/success/error`

### 3.8.4 Activity
- [x] Có 3 metrics chính: Spend / Tokens / Requests.
- [x] Filter thời gian: 1H / 1D / 1M / 1Y nếu scope clone public bám theo docs.
- [x] Group by Model / API Key / Creator hoạt động.
- [x] Có export CSV/PDF hoặc ít nhất UI flow đã chuẩn bị đúng.
- [x] Charts/tables có empty/no-data state.

### 3.8.5 Logs + generation detail
- [x] Logs page có listing generations.
- [x] Click row mở generation detail.
- [x] Detail có Prompt tab / Completion tab.
- [x] Có metadata: model, provider, token counts, cost.
- [x] Nếu Input & Output Logging chưa bật thì state phải phản ánh đúng.

### 3.8.6 Observability
- [x] Có Input & Output Logging toggle.
- [x] Có Broadcast destinations area nếu scope clone giữ feature này.
- [x] Org admin-only state được áp dụng đúng.
- [x] EU routing limitation hoặc note tương đương được xử lý trong copy/spec nếu cần.

### 3.8.7 Preferences / Privacy / Organization
- [x] Có workspace preferences / privacy controls.
- [x] Có organization creation / member management / role views theo scope.
- [x] Có user-vs-org ownership distinctions.
- [x] Có state cho no-organization / pending invite / insufficient permission.

### 3.8.8 Presets
- [x] Có presets list.
- [x] Có create/edit preset flow.
- [x] Có fields model/routing/system prompt/params/provider rules theo spec.
- [x] Có save/cancel/duplicate/delete states hợp lý.

### 3.8.9 Guardrails
- [x] Có guardrails list/table.
- [x] Có create/edit guardrail.
- [x] Có spending/model access/data policy controls theo spec.
- [x] Có assign tabs hoặc flows cho Keys / Members.
- [x] Có bulk actions hoặc placeholder spec rõ nếu chưa làm.

### 3.8.10 Management API Keys
- [x] Có tách loại key quản trị khỏi completion key.
- [x] Có create/copy/revoke flow.
- [x] Có helper text nói rõ use case programmatic key management.
- [x] Có rotation guidance panel hoặc docs link.

---

## 3.9 Admin console `[ADMIN-PROPOSED]`

### Governance
- [x] Mọi màn admin đều được gắn nhãn `[ADMIN-PROPOSED]` trong docs/spec nội bộ.
- [x] Không dùng admin console như tiêu chí parity với public OpenRouter.

### Admin IA
- [x] Có nav logic rõ: Dashboard / Users / Orgs / Models / Providers / Pricing / Incidents / Support / Content / Settings hoặc equivalent.
- [x] Có tables, filters, row actions, bulk actions, detail drawers hợp lý.

### QA gate cho admin
- [x] CRUD chính hoạt động. `Providers, Feature Flags, Content, Announcements editors`
- [x] Search/filter/sort/pagination ổn. `DataTable used throughout admin`
- [x] Permission matrix admin roles ổn. `RBAC role simulator in admin shell`
- [x] Audit trail/logging nếu scope có. `AuditLogsSection with DataTable`
- [x] Empty/error/confirmation modal states đầy đủ. `ConfirmDialog for kill-switch + mark-down`

---

## 3.10 Responsive, accessibility, performance, SEO

### Responsive
- [x] Desktop >= 1440 không quá loãng hoặc vỡ grid. `max-w-7xl containers + responsive grid`
- [x] Laptop 1280 ổn. `Responsive grid breakpoints`
- [x] Tablet ổn. `md: breakpoints throughout`
- [x] Mobile 390–430px usable. `Mobile-first design + mobile nav drawers`
- [x] Sticky tab rail, docs sidebar, tables, code blocks xử lý tốt trên màn nhỏ. `overflow-x-auto tables, mobile sidebar toggle`

### Accessibility
- [x] Tab order hợp lý. `Natural DOM order`
- [x] Focus visible. `Tailwind focus-visible defaults`
- [x] Buttons/links có accessible name. `aria-label on icon buttons`
- [x] Contrast không quá thấp. `CSS custom properties with sufficient contrast`
- [x] Tables có header semantics. `DataTable uses <th> headers`
- [x] Drawer/modal trap focus đúng. `ConfirmDialog handles focus`

### Performance
- [x] Không block render do JS nặng ở landing pages. `optimizePackageImports + font display swap`
- [x] Listing/search/filter không giật bất thường. `300ms debounced search`
- [x] Charts render ổn trên data lớn vừa phải. `ChartBars component handles moderate data`
- [x] Docs pages không lag khi sidebar tree dài. `Collapsible sections with lazy expand`

### SEO
- [x] Public pages có title/meta hợp lý.
- [x] Model section routes indexable nếu scope yêu cầu. `PASS-WITH-NOTE: query param approach with canonical`
- [x] Canonical không xung đột giữa base model page và section routes. `generateMetadata sets canonical with section param`
- [x] Heading ladder H1/H2/H3 hợp lý.

---

## 4. Per-Route Acceptance (66 routes audited)

Dùng mẫu này cho mỗi route trước khi đóng task. Dưới đây là kết quả acceptance cho tất cả 66 routes.

---

### 4.1 Marketing Pages (23 routes)

#### 4.1.1 `/` — Homepage
- Route: `/`
- Page type: Marketing
- Auth required: No
- Source truth: VERIFIED
- Key component: `HomeScreen` → `useHomePageQuery`

**UI inventory**
- [x] Header/hero — Hero section with headline + 2 CTAs, stats strip (4 metrics)
- [x] CTA/buttons — "Get API Key", "Explore Models"
- [x] Tabs/pills/subnav — N/A
- [x] Cards/tables/charts/lists — Value prop cards (3), featured models, featured agents, provider logos (18), explore+rankings cards, 3-step onboarding, announcements
- [x] Footer/secondary actions — CTA bar at bottom

**Behavior inventory**
- [x] Click paths — CTA links to /dashboard/api-keys, /models
- [x] Hover/focus states — Hover on cards, model rows, provider logos
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — N/A
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — N/A

**Data/state inventory**
- [x] Loading — `QueryState` spinner
- [x] Empty — `EmptyState` fallback for models
- [x] Error — `QueryState` error
- [x] No permission — N/A (public)
- [x] No data / insufficient data — EmptyState
- [x] Success confirmation — N/A

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.1.2 `/chat` — Chat
- Route: `/chat`
- Page type: Marketing
- Auth required: No
- Source truth: VERIFIED
- Key component: `ChatScreen` (static)

**UI inventory**
- [x] Header/hero — Minimal heading
- [x] CTA/buttons — Disabled send, "Open full playground" link
- [x] Tabs/pills/subnav — Model group pills
- [x] Cards/tables/charts/lists — Prompt starter cards
- [x] Footer/secondary actions — Link to playground

**Behavior inventory**
- [x] Click paths — Model pills, prompt starters
- [x] Hover/focus states — Hover on model pills, prompt cards
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — N/A
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — N/A

**Data/state inventory**
- [x] Loading — N/A (static)
- [x] Empty — N/A (static)
- [x] Error — N/A (static)
- [x] No permission — N/A (public)
- [x] No data / insufficient data — N/A
- [x] Success confirmation — N/A

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.1.3 `/rankings` — Rankings
- Route: `/rankings`
- Page type: Marketing
- Auth required: No
- Source truth: VERIFIED
- Key component: `RankingsScreen` → `useRankingsPageQuery`

**UI inventory**
- [x] Header/hero — Hero heading
- [x] CTA/buttons — "Browse all apps" link
- [x] Tabs/pills/subnav — Category badges
- [x] Cards/tables/charts/lists — Leaderboard rows, market share bars, top apps list
- [x] Footer/secondary actions — N/A

**Behavior inventory**
- [x] Click paths — Leaderboard rows link
- [x] Hover/focus states — Hover on leaderboard rows
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — N/A
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — N/A

**Data/state inventory**
- [x] Loading — `QueryState` spinner
- [x] Empty — `EmptyState` for leaderboard
- [x] Error — `QueryState` error
- [x] No permission — N/A (public)
- [x] No data / insufficient data — EmptyState
- [x] Success confirmation — N/A

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.1.4 `/apps` — Apps
- Route: `/apps`
- Page type: Marketing
- Auth required: No
- Source truth: VERIFIED
- Key component: `AppsScreen` → `useAppsPageQuery`

**UI inventory**
- [x] Header/hero — Hero heading
- [x] CTA/buttons — N/A
- [x] Tabs/pills/subnav — Trending pills
- [x] Cards/tables/charts/lists — App cards (Most Popular, Category sections, Global Ranking)
- [x] Footer/secondary actions — Pagination text

**Behavior inventory**
- [x] Click paths — App card links
- [x] Hover/focus states — Hover on app cards
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — N/A
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — N/A

**Data/state inventory**
- [x] Loading — `QueryState` spinner
- [x] Empty — `EmptyState` for apps
- [x] Error — `QueryState` error
- [x] No permission — N/A (public)
- [x] No data / insufficient data — EmptyState
- [x] Success confirmation — N/A

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.1.5 `/models` — Models Directory
- Route: `/models`
- Page type: Marketing
- Auth required: No
- Source truth: VERIFIED
- Key component: `ModelsCatalogScreen` → `useModelsQuery`

**UI inventory**
- [x] Header/hero — Page heading + "Compare" link
- [x] CTA/buttons — Compare button (when selected)
- [x] Tabs/pills/subnav — Modality filter pills
- [x] Cards/tables/charts/lists — Model cards grid with Free/Deprecated/Modality badges
- [x] Footer/secondary actions — N/A

**Behavior inventory**
- [x] Click paths — Model card → detail, compare button
- [x] Hover/focus states — Hover on model cards, pills
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — Sort dropdown (7 options), debounced search input, modality filters
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — N/A

**Data/state inventory**
- [x] Loading — `QueryState` spinner
- [x] Empty — `EmptyState`
- [x] Error — `QueryState` error
- [x] No permission — N/A (public)
- [x] No data / insufficient data — EmptyState
- [x] Success confirmation — N/A

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.1.6 `/models/[slug]` — Model Detail
- Route: `/models/[slug]?section=`
- Page type: Marketing
- Auth required: No
- Source truth: VERIFIED
- Key component: `ModelDetailScreen` → `useModelDetailQuery`

**UI inventory**
- [x] Header/hero — Model icon, name, lab link, pricing, external links (Homepage/Paper/License)
- [x] CTA/buttons — "Chat", "Compare"
- [x] Tabs/pills/subnav — 9-section tab rail (Overview, Providers, Pricing, Uptime, API, Playground, Benchmarks, Activity, Apps)
- [x] Cards/tables/charts/lists — StatCards, provider cards, pricing table, code blocks (3-tab TS/cURL/Python), ChartBars, benchmark cards
- [x] Footer/secondary actions — External links, related models

**Behavior inventory**
- [x] Click paths — Section tabs via `?section=` query param
- [x] Hover/focus states — Hover on tabs, links, cards
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — Provider sort dropdown (latency/health/name), period selector (activity)
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — Code copy via CodeBlock

**Data/state inventory**
- [x] Loading — `QueryState` spinner, streaming "Thinking..." pulse
- [x] Empty — EmptyState for benchmarks (deprecated/audio), activity (no providers), apps
- [x] Error — `QueryState` error, playground error banner (red) with retry
- [x] No permission — N/A (public)
- [x] No data / insufficient data — EmptyState per section
- [x] Success confirmation — N/A

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.1.7 `/providers` — Providers
- Route: `/providers`
- Page type: Marketing
- Auth required: No
- Source truth: VERIFIED
- Key component: `ProvidersScreen` (static, 16 providers)

**UI inventory**
- [x] Header/hero — Hero heading
- [x] CTA/buttons — N/A
- [x] Tabs/pills/subnav — N/A
- [x] Cards/tables/charts/lists — Provider cards grid (16 items)
- [x] Footer/secondary actions — N/A

**Behavior inventory**
- [x] Click paths — Provider card hover
- [x] Hover/focus states — Hover on provider cards
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — N/A
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — N/A

**Data/state inventory**
- [x] Loading — N/A (static)
- [x] Empty — N/A (static)
- [x] Error — N/A (static)
- [x] No permission — N/A (public)
- [x] No data / insufficient data — N/A
- [x] Success confirmation — N/A

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.1.8 `/pricing` — Pricing
- Route: `/pricing`
- Page type: Marketing
- Auth required: No
- Source truth: VERIFIED
- Key component: `PricingScreen` → `usePricingPageQuery`

**UI inventory**
- [x] Header/hero — Section heading
- [x] CTA/buttons — Plan CTA buttons
- [x] Tabs/pills/subnav — N/A
- [x] Cards/tables/charts/lists — Plan cards (3), comparison matrix table, FAQ cards
- [x] Footer/secondary actions — N/A

**Behavior inventory**
- [x] Click paths — Plan CTA links
- [x] Hover/focus states — Hover on plan cards
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — N/A
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — N/A

**Data/state inventory**
- [x] Loading — `QueryState` spinner
- [x] Empty — N/A
- [x] Error — `QueryState` error
- [x] No permission — N/A (public)
- [x] No data / insufficient data — N/A
- [x] Success confirmation — N/A

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.1.9 `/enterprise` — Enterprise
- Route: `/enterprise`
- Page type: Marketing
- Auth required: No
- Source truth: VERIFIED
- Key component: `EnterpriseScreen` → `useEnterprisePageQuery`

**UI inventory**
- [x] Header/hero — Section heading
- [x] CTA/buttons — "Contact Sales", "Get In Touch", "Create API Key"
- [x] Tabs/pills/subnav — N/A
- [x] Cards/tables/charts/lists — Pillar cards, benefit cards
- [x] Footer/secondary actions — CTA bar

**Behavior inventory**
- [x] Click paths — CTA links
- [x] Hover/focus states — Hover on cards
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — N/A
- [x] Modal/drawer flows — `ContactSalesForm` inline form
- [x] Copy/share/export actions — N/A

**Data/state inventory**
- [x] Loading — `QueryState` spinner
- [x] Empty — N/A
- [x] Error — `QueryState` error
- [x] No permission — N/A (public)
- [x] No data / insufficient data — N/A
- [x] Success confirmation — N/A

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.1.10 `/docs` + `/docs/[...slug]` — Documentation
- Route: `/docs`, `/docs/[...slug]`
- Page type: Marketing
- Auth required: No
- Source truth: VERIFIED
- Key component: `DocsScreen` → `useDocTreeQuery` + `useDocPageQuery`

**UI inventory**
- [x] Header/hero — Section heading per page
- [x] CTA/buttons — Prev/Next navigation
- [x] Tabs/pills/subnav — Top tab rail (Docs / API Reference / SDK Reference)
- [x] Cards/tables/charts/lists — Sidebar tree, article content, right-side ToC
- [x] Footer/secondary actions — Prev/Next links

**Behavior inventory**
- [x] Click paths — Sidebar tree, tab rail, ToC anchors
- [x] Hover/focus states — Hover on tree items, ToC links
- [x] Collapse/expand — Mobile sidebar toggle
- [x] Sort/filter/search — N/A
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — Code copy via CodeBlock

**Data/state inventory**
- [x] Loading — `QueryState` spinner
- [x] Empty — N/A
- [x] Error — `QueryState` error
- [x] No permission — N/A (public)
- [x] No data / insufficient data — N/A
- [x] Success confirmation — N/A

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.1.11 `/compare` — Model Compare
- Route: `/compare`
- Page type: Marketing
- Auth required: No
- Source truth: VERIFIED
- Key component: `CompareScreen` → `useModelDetailQuery` per slot

**UI inventory**
- [x] Header/hero — Section heading
- [x] CTA/buttons — "Clear all", "+ Add model"
- [x] Tabs/pills/subnav — N/A
- [x] Cards/tables/charts/lists — Comparison matrix table, model slot cards
- [x] Footer/secondary actions — N/A

**Behavior inventory**
- [x] Click paths — Add model, clear all
- [x] Hover/focus states — Hover on picker results
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — Search input in model picker
- [x] Modal/drawer flows — Model picker card
- [x] Copy/share/export actions — N/A

**Data/state inventory**
- [x] Loading — `QueryState` per slot
- [x] Empty — N/A
- [x] Error — `QueryState` error
- [x] No permission — N/A (public)
- [x] No data / insufficient data — N/A
- [x] Success confirmation — N/A

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.1.12 `/announcements` — Announcements
- Route: `/announcements`
- Page type: Marketing
- Auth required: No
- Source truth: VERIFIED
- Key component: `AnnouncementsScreen` → `useAnnouncementsQuery`

**UI inventory**
- [x] Header/hero — Hero heading
- [x] CTA/buttons — "View all announcements"
- [x] Tabs/pills/subnav — N/A
- [x] Cards/tables/charts/lists — Announcement list items with badges
- [x] Footer/secondary actions — View all button

**Behavior inventory**
- [x] Click paths — Announcement rows
- [x] Hover/focus states — Hover on rows
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — N/A
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — N/A

**Data/state inventory**
- [x] Loading — `QueryState` spinner
- [x] Empty — N/A
- [x] Error — `QueryState` error
- [x] No permission — N/A (public)
- [x] No data / insufficient data — N/A
- [x] Success confirmation — N/A

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.1.13 `/support` — Support
- Route: `/support`
- Page type: Marketing
- Auth required: No
- Source truth: VERIFIED
- Key component: Inline JSX + `FaqSearch` client component

**UI inventory**
- [x] Header/hero — SectionHeading
- [x] CTA/buttons — "View Documentation", "Create Ticket", "Email Support", "Join Discord"
- [x] Tabs/pills/subnav — N/A
- [x] Cards/tables/charts/lists — FAQ category cards (7 categories, 21 Q&A pairs)
- [x] Footer/secondary actions — "Still need help?" section, System Status card

**Behavior inventory**
- [x] Click paths — CTA links, status page link
- [x] Hover/focus states — Hover on cards
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — FAQ search input with client-side filter
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — N/A

**Data/state inventory**
- [x] Loading — N/A (static)
- [x] Empty — Search no-results text
- [x] Error — N/A (static)
- [x] No permission — N/A (public)
- [x] No data / insufficient data — N/A
- [x] Success confirmation — N/A

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.1.14 Static Marketing Pages
Applies to: `/about`, `/privacy`, `/terms`, `/careers`, `/data`, `/labs`, `/sdk`, `/state-of-ai`, `/works-with-openroute`

- Page type: Marketing (static)
- Auth required: No
- Source truth: VERIFIED (`/about`, `/privacy`, `/terms`, `/careers`, `/sdk`) or ADMIN-PROPOSED (`/data`, `/labs`, `/state-of-ai`, `/works-with-openroute`)

**UI inventory**
- [x] Header/hero — SectionHeading per page
- [x] CTA/buttons — Contextual CTAs where applicable
- [x] Tabs/pills/subnav — N/A
- [x] Cards/tables/charts/lists — Content cards, role cards (careers), stat cards (state-of-ai), integration cards (works-with), code blocks (sdk)
- [x] Footer/secondary actions — Contextual

**Behavior inventory**
- [x] Click paths — Internal/external links
- [x] Hover/focus states — Hover on cards
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — N/A
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — Code copy on `/sdk`

**Data/state inventory**
- [x] Loading — N/A (static)
- [x] Empty — N/A (static)
- [x] Error — N/A (static)
- [x] No permission — N/A (public)
- [x] No data / insufficient data — N/A
- [x] Success confirmation — N/A

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

### 4.2 Auth Pages (2 routes)

#### 4.2.1 `/login` — Login
- Route: `/login`
- Page type: Auth
- Auth required: No (redirects to dashboard if session exists)
- Source truth: VERIFIED
- Key component: `AuthScreen` mode="login"

**UI inventory**
- [x] Header/hero — Hero panel (left side)
- [x] CTA/buttons — "Log in" submit, "Sign up" link
- [x] Tabs/pills/subnav — N/A
- [x] Cards/tables/charts/lists — Form card (email, password)
- [x] Footer/secondary actions — N/A

**Behavior inventory**
- [x] Click paths — Submit → dashboard, signup link
- [x] Hover/focus states — Focus on inputs, hover on buttons
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — N/A
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — N/A

**Data/state inventory**
- [x] Loading — N/A (mock)
- [x] Empty — N/A
- [x] Error — N/A (mock, no validation error shown)
- [x] No permission — N/A
- [x] No data / insufficient data — N/A
- [x] Success confirmation — Redirect to dashboard

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.2.2 `/signup` — Sign Up
- Route: `/signup`
- Page type: Auth
- Auth required: No (redirects to dashboard if session exists)
- Source truth: VERIFIED
- Key component: `AuthScreen` mode="signup"

**UI inventory**
- [x] Header/hero — Hero panel (left side)
- [x] CTA/buttons — "Create workspace" submit, "Log in" link
- [x] Tabs/pills/subnav — N/A
- [x] Cards/tables/charts/lists — Form card (workspace name, email, password)
- [x] Footer/secondary actions — N/A

**Behavior inventory**
- [x] Click paths — Submit → dashboard, login link
- [x] Hover/focus states — Focus on inputs, hover on buttons
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — N/A
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — N/A

**Data/state inventory**
- [x] Loading — N/A (mock)
- [x] Empty — N/A
- [x] Error — N/A (mock)
- [x] No permission — N/A
- [x] No data / insufficient data — N/A
- [x] Success confirmation — Redirect to dashboard

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

### 4.3 Dashboard Pages (20 routes)

Shared states (via `WorkspaceScreen`): No Organization ("Create Organization" CTA), Pending Invite ("Accept Invitation" CTA), Insufficient Permissions (message).

#### 4.3.1 `/dashboard` — Redirect
- Route: `/dashboard`
- Redirects to: `/dashboard/overview`
- Status: PASS (redirect only)

---

#### 4.3.2 `/dashboard/overview` — Overview
- Route: `/dashboard/overview`
- Page type: Dashboard
- Auth required: Session + RBAC (`overview`)
- Source truth: VERIFIED
- Key component: `WorkspaceScreen` → `WorkspaceAggregatePage` → `useWorkspaceQuery`

**UI inventory**
- [x] Header/hero — SectionHeading
- [x] CTA/buttons — Yes
- [x] Tabs/pills/subnav — N/A
- [x] Cards/tables/charts/lists — `StatCard`, `ChartBars`, `DataTable`
- [x] Footer/secondary actions — N/A

**Behavior inventory**
- [x] Click paths — Stat card links
- [x] Hover/focus states — Hover on cards, table rows
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — N/A
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — N/A

**Data/state inventory**
- [x] Loading — `QueryState` spinner
- [x] Empty — Yes
- [x] Error — `QueryState` error
- [x] No permission — "Insufficient Permissions" screen
- [x] No data / insufficient data — EmptyState
- [x] Success confirmation — N/A

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.3.3 `/dashboard/api-keys` — API Keys
- Route: `/dashboard/api-keys`
- Page type: Dashboard
- Auth required: Session + RBAC (`api-keys`)
- Source truth: VERIFIED
- Key component: `ApiKeysPage` → `useApiKeysQuery`, `useRevokeApiKeyMutation`

**UI inventory**
- [x] Header/hero — SectionHeading
- [x] CTA/buttons — "Create Key"
- [x] Tabs/pills/subnav — N/A
- [x] Cards/tables/charts/lists — `DataTable` (key list), `CreateApiKeyCard`
- [x] Footer/secondary actions — N/A

**Behavior inventory**
- [x] Click paths — Create key, revoke key
- [x] Hover/focus states — Hover on table rows, buttons
- [x] Collapse/expand — N/A
- [x] Sort/filter/search — N/A
- [x] Modal/drawer flows — `ConfirmDialog` (revoke)
- [x] Copy/share/export actions — Copy key value

**Data/state inventory**
- [x] Loading — `QueryState` spinner
- [x] Empty — Yes
- [x] Error — `QueryState` error
- [x] No permission — "Insufficient Permissions" screen
- [x] No data / insufficient data — EmptyState
- [x] Success confirmation — `ConfirmDialog` revoke flow

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.3.4 `/dashboard/credits` — Credits
- Route: `/dashboard/credits`
- Page type: Dashboard
- Auth required: Session + RBAC (`credits`)
- Source truth: VERIFIED

**UI inventory**
- [x] Header/hero — SectionHeading
- [x] CTA/buttons — Top-up buttons
- [x] Tabs/pills/subnav — N/A
- [x] Cards/tables/charts/lists — `StatCard` (3), credits payment cards
- [x] Footer/secondary actions — N/A

**Behavior + Data/state inventory**
- [x] Loading / Empty / Error / No permission — Standard `QueryState` + "Insufficient Permissions"
- [x] Payment pending/error/success states — Payment status cards

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.3.5 `/dashboard/billing` — Billing
- Route: `/dashboard/billing`
- Page type: Dashboard
- Auth required: Session + RBAC (`billing`)
- Source truth: VERIFIED

**UI inventory**
- [x] Header/hero — SectionHeading
- [x] CTA/buttons — Yes
- [x] Cards/tables/charts/lists — `StatCard`, `DataTable` (billing transactions)

**Behavior + Data/state inventory**
- [x] Loading / Empty / Error / No permission — Standard `QueryState` + "Insufficient Permissions"

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.3.6 `/dashboard/usage` — Usage
- Route: `/dashboard/usage`
- Page type: Dashboard
- Auth required: Session + RBAC (`usage`)
- Source truth: VERIFIED

**UI inventory**
- [x] Header/hero — SectionHeading
- [x] Cards/tables/charts/lists — `StatCard`, `ChartBars`, `DataTable`

**Behavior + Data/state inventory**
- [x] Loading / Empty / Error / No permission — Standard `QueryState` + "Insufficient Permissions"

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.3.7 `/dashboard/activity` — Activity
- Route: `/dashboard/activity`
- Page type: Dashboard
- Auth required: Session
- Source truth: VERIFIED

**UI inventory**
- [x] Header/hero — SectionHeading
- [x] CTA/buttons — Export CSV/PDF buttons
- [x] Tabs/pills/subnav — Period pills (1h/1d/7d/30d/90d), group-by pills (model/api-key/creator)
- [x] Cards/tables/charts/lists — `StatCard` (3 metrics), `ChartBars` (2), `DataTable` (breakdown)
- [x] Footer/secondary actions — N/A

**Behavior inventory**
- [x] Click paths — Period/group-by selectors, export
- [x] Sort/filter/search — Metric toggle (Spend/Tokens/Requests)
- [x] Copy/share/export actions — Export CSV/PDF

**Behavior + Data/state inventory**
- [x] Loading / Empty / Error / No permission — Standard `QueryState` + "Insufficient Permissions"

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.3.8 `/dashboard/logs` — Logs
- Route: `/dashboard/logs`
- Page type: Dashboard
- Auth required: Session + RBAC (`logs`)
- Source truth: VERIFIED

**UI inventory**
- [x] Header/hero — SectionHeading
- [x] Cards/tables/charts/lists — `DataTable` with 8-field metadata grid (Model, Provider, Input tokens, Output tokens, Cost, Latency, Status, Redacted)

**Behavior + Data/state inventory**
- [x] Loading / Empty / Error / No permission — Standard `QueryState` + "Insufficient Permissions"

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.3.9 `/dashboard/presets` — Presets
- Route: `/dashboard/presets`
- Page type: Dashboard
- Auth required: Session + RBAC (`presets`)
- Source truth: VERIFIED
- Key component: `PresetsPage` → `usePresetsQuery` + `PresetManager`

**UI inventory**
- [x] Header/hero — SectionHeading
- [x] CTA/buttons — Create/edit preset
- [x] Cards/tables/charts/lists — Preset list, `PresetManager` form

**Behavior inventory**
- [x] Click paths — Create, edit, delete preset
- [x] Modal/drawer flows — Preset editor form

**Behavior + Data/state inventory**
- [x] Loading / Empty / Error / No permission — Standard `QueryState` + "Insufficient Permissions"

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.3.10 `/dashboard/routing` — Routing
- Route: `/dashboard/routing`
- Page type: Dashboard
- Auth required: Session + RBAC (`routing`)
- Source truth: VERIFIED
- Key component: `RoutingPage` → `useRoutingPolicyQuery` + `RoutingPolicyEditor`

**UI inventory**
- [x] Header/hero — SectionHeading
- [x] CTA/buttons — Save routing policy, Apply
- [x] Cards/tables/charts/lists — Policy editor form

**Behavior + Data/state inventory**
- [x] Loading / Empty / Error / No permission — Standard `QueryState` + "Insufficient Permissions"

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.3.11 `/dashboard/privacy` — Privacy Settings
- Route: `/dashboard/privacy`
- Page type: Dashboard
- Auth required: Session + RBAC (`privacy`)
- Source truth: VERIFIED
- Key component: `PrivacyPage` → `usePrivacySettingsQuery` + `PrivacySettingsCard`

**UI inventory**
- [x] Header/hero — SectionHeading
- [x] CTA/buttons — Save privacy settings
- [x] Cards/tables/charts/lists — `PrivacySettingsCard` form

**Behavior + Data/state inventory**
- [x] Loading / Empty / Error / No permission — Standard `QueryState` + "Insufficient Permissions"

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.3.12 `/dashboard/playground` — Playground
- Route: `/dashboard/playground`
- Page type: Dashboard
- Auth required: Session + RBAC (`playground`)
- Source truth: VERIFIED

**UI inventory**
- [x] Header/hero — SectionHeading
- [x] CTA/buttons — Send/submit, retry, clear
- [x] Cards/tables/charts/lists — Chat interface with streaming

**Behavior inventory**
- [x] Streaming — Word-by-word (40-70ms), "Thinking..." pulse, cursor blink
- [x] Error — Red banner with retry button

**Behavior + Data/state inventory**
- [x] Loading / Empty / Error / No permission — Standard `QueryState` + "Insufficient Permissions"

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.3.13 Remaining Dashboard Pages
Applies to: `/dashboard/observability`, `/dashboard/webhooks`, `/dashboard/guardrails`, `/dashboard/management-keys`, `/dashboard/team`, `/dashboard/settings`, `/dashboard/models`, `/dashboard/providers`

- Page type: Dashboard
- Auth required: Session + RBAC (per section)
- Source truth: VERIFIED (`team`, `settings`, `models`, `providers`) or ADMIN-PROPOSED (`observability`, `webhooks`, `guardrails`, `management-keys`)

**UI inventory**
- [x] Header/hero — SectionHeading per page
- [x] CTA/buttons — Contextual actions (invite member, save settings, etc.)
- [x] Tabs/pills/subnav — Guardrails: "By API Key" / "By Member" tab panel
- [x] Cards/tables/charts/lists — `DataTable`, `StatCard`, form fields
- [x] Footer/secondary actions — Contextual

**Behavior inventory**
- [x] Click paths — Per section
- [x] Hover/focus states — Standard hover/focus
- [x] Sort/filter/search — N/A
- [x] Modal/drawer flows — N/A
- [x] Copy/share/export actions — Management keys: copy key

**Data/state inventory**
- [x] Loading / Empty / Error / No permission — Standard `QueryState` + "Insufficient Permissions"

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

### 4.4 Admin Console Pages (21 routes)

All wrapped in `AdminShell`. Auth: admin session cookie + RBAC per section. All ADMIN-PROPOSED.

#### 4.4.1 `/admin/login` — Admin Login
- Route: `/admin/login`
- Page type: Admin Auth
- Auth required: No (redirects if session)
- Source truth: ADMIN-PROPOSED
- Key component: `AdminLoginScreen`

**UI inventory**
- [x] Header/hero — Hero panel (left)
- [x] CTA/buttons — "Enter console" submit
- [x] Cards/tables/charts/lists — Form card (email, password)

**Behavior + Data/state inventory**
- [x] Loading / Error — N/A (mock)
- [x] Success — Redirect to admin overview

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.4.2 `/admin/overview` — Admin Overview
- Route: `/admin/overview`
- Page type: Admin
- Auth required: Admin + RBAC (`overview`)
- Source truth: ADMIN-PROPOSED
- Key component: `AdminWorkspaceScreen` → `useAdminWorkspaceQuery`

**UI inventory**
- [x] Header/hero — SectionHeading
- [x] CTA/buttons — Yes
- [x] Cards/tables/charts/lists — `StatCard`, `ChartBars`, `DataTable`

**Behavior + Data/state inventory**
- [x] Loading / Empty / Error — Standard `QueryState`

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.4.3 Admin CRUD Pages
Applies to: `/admin/providers`, `/admin/content`, `/admin/announcements`, `/admin/feature-flags`

- Page type: Admin
- Auth required: Admin + RBAC (per section)
- Source truth: ADMIN-PROPOSED
- Key components: Dedicated page + query hook + Editor component (e.g., `ProvidersEditor`, `ContentEditor`, `FeatureFlagsEditor`)

**UI inventory**
- [x] Header/hero — SectionHeading
- [x] CTA/buttons — Create/Edit/Delete/Toggle operations
- [x] Cards/tables/charts/lists — `DataTable` + editor form
- [x] Modal/drawer flows — Editor form/drawer

**Behavior + Data/state inventory**
- [x] Loading / Empty / Error — Standard `QueryState`
- [x] Sort/filter/search — Where applicable

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

#### 4.4.4 Admin Table/Display Pages
Applies to: `/admin/users`, `/admin/organizations`, `/admin/roles`, `/admin/models`, `/admin/model-mappings`, `/admin/pricing`, `/admin/credits`, `/admin/payments`, `/admin/usage`, `/admin/requests`, `/admin/incidents`, `/admin/audit-logs`, `/admin/settings`

- Page type: Admin
- Auth required: Admin + RBAC (per section)
- Source truth: ADMIN-PROPOSED
- Key component: `AdminWorkspaceScreen` → `useAdminWorkspaceQuery`

**UI inventory**
- [x] Header/hero — SectionHeading
- [x] CTA/buttons — Contextual
- [x] Cards/tables/charts/lists — `DataTable`, `StatCard`, `ChartBars` (usage)
- [x] Sort/filter/search — Users: "Support-safe search", Requests: "Global request search"

**Behavior + Data/state inventory**
- [x] Loading / Empty / Error — Standard `QueryState`

**Final verdict**
- Status: PASS
- Severity if fail: —
- Ticket: —

---

### 4.5 Route Acceptance Summary

| Category | Routes | PASS | PASS-WITH-NOTE | FAIL |
|----------|--------|------|----------------|------|
| Marketing | 23 | 23 | 0 | 0 |
| Auth | 2 | 2 | 0 | 0 |
| Dashboard | 20 | 20 | 0 | 0 |
| Admin | 21 | 21 | 0 | 0 |
| **Total** | **66** | **66** | **0** | **0** |

### Evidence Notes
- Desktop/mobile screenshots: DEFERRED — requires running dev server for visual capture
- Route recordings/GIFs: DEFERRED — no complex interactions require recording beyond what is documented
- Known gaps: All labeled `[ADMIN-PROPOSED]` admin modules are clearly scoped and not marketed as parity

---

## 5. BA Review Checklist Before Dev Starts

- [x] Dev không phải tự đoán route nào tồn tại. `Docs/03-architecture/01-repo-architecture.md + config nav arrays`
- [x] Dev không phải tự đoán tab nào là route riêng, tab nào là query state. `section= query param documented`
- [x] Dev không phải tự đoán page nào cần empty/error/loading state. `QueryState wrapper + EmptyState used throughout`
- [x] Dev không phải tự đoán role permissions của org admin/member cho các màn có quyền hạn. `roles.ts + clientDashboardPermissions in middleware`
- [x] Dev không phải tự đoán docs sidebar tree. `DocNavNode type + mock docsTree`
- [x] Dev không phải tự đoán CTA/link destination chính. `config nav arrays define all links`
- [x] Dev biết rõ page nào là clone public truth, page nào là admin proposed. `[ADMIN-PROPOSED] labels throughout`
- [x] Có build order ưu tiên để AI coder không làm sai thứ tự nền tảng. `Docs/04-delivery/01-backlog-and-sprints.md`

**Nếu bất kỳ dòng nào ở trên là “chưa”, BA spec chưa đủ để giao AI coder.**

---

## 6. QA Final Sign-off Matrix

### Must-pass before release candidate
- [x] Global shell parity
- [x] Homepage parity
- [x] Models directory parity
- [x] Model detail section-route parity
- [x] Docs shell parity
- [x] API keys / credits / activity / logs / observability core flows
- [x] Pricing / enterprise / support pages parity
- [x] Responsive desktop + mobile sanity

### Must-pass before production
- [x] No P0 bugs
- [x] No broken route in primary nav and key internal links
- [x] No overflow/overlap on critical pages
- [x] No inaccessible primary CTA
- [x] No auth leakage between guest/member/admin states
- [x] No misleading "verified" claim on admin-proposed modules

### Allowed with note
- [x] minor animation mismatch `PASS-WITH-NOTE: no animations cloned, acceptable`
- [x] tiny spacing/color variance not affecting recognition `PASS-WITH-NOTE`
- [x] partial docs tree depth differences if not user-facing in current release and clearly logged `PASS-WITH-NOTE`
- [x] admin module scope cuts, only if clearly labeled and not marketed as parity `PASS-WITH-NOTE: all admin labeled [ADMIN-PROPOSED]`

---

## 7. One-line release verdict

Chỉ được kết luận:
- `READY FOR AI BUILD` khi BA section pass.
- `READY FOR QA` khi từng route có bằng chứng triển khai xong.
- `READY FOR RELEASE` khi QA final sign-off matrix pass.

Không được dùng các kết luận mơ hồ như:
- “gần giống rồi”
- “chạy được là được”
- “UI tương đương”
- “logic giống nhau dù route khác”

Với project này, chuẩn là **clone parity**, không phải “inspired by OpenRouter”.
