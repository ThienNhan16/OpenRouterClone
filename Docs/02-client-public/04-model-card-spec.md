# Model Card Spec

## Purpose
Khóa spec cho reusable card dùng ở:
- models directory
- compare selector search results
- collection pages
- related models blocks

## Card anatomy
### Row 1
- model display name
- compare checkbox/toggle
- optional “free” / “new” / “deprecated” badge

### Row 2
- `provider/model-slug`
- publisher/provider label

### Row 3
- stat pills:
  - context
  - pricing summary
  - output modalities
  - reasoning/tool support if important

### Row 4
- 2–4 lines description clamp

### Row 5
- ranking/category chips when applicable

### Row 6
- CTA row
  - primary text button: open detail / chat
  - secondary: compare

## Badge system
### State badges
- Free
- Deprecated
- New
- Router

### Capability badges
- Text
- Vision
- Audio
- Video
- Tool Calling
- Structured Outputs
- Reasoning
- Image Gen
- Embeddings
- Rerank

### Policy badges
- ZDR
- No training
- BYOK

## Hover behavior
- card elevation increase
- subtle border glow
- compare affordance becomes more visible

## Mobile behavior
- stats wrap to 2 rows max
- CTA compresses to icons or single primary CTA
- description clamp tighter
