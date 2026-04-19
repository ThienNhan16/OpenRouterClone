# Apps & Category Rankings

## Routes
- `/apps`
- `/apps/category/:category`
- `/apps/category/:category/:subcategory`

## Observed top categories [VERIFIED]
- Coding Agents
- Productivity
- Entertainment
- Creative

## Observed subcategories [VERIFIED]
### Coding Agents
- CLI Agents
- IDE Extensions
- Cloud Agents
- Programming App
- Native App Builders

### Productivity
- General Chat
- Personal Agents

### Entertainment
- Roleplay
- Game

### Creative
- Image Generation (observed)

## Page anatomy
1. breadcrumb (`Apps › Category › Subcategory`)
2. title (`Coding Agents Rankings`, `Roleplay Rankings`, etc.)
3. metric switcher (`Tokens`, `Requests`, `Today`)
4. ranked app list
5. back-link to parent category

## App row/card anatomy
- rank number
- app name
- short description
- domain/source label when present
- metric value
- outbound link or detail action

## Behavioral rules
- same list component reused across categories
- category page may expose subcategory chips under title
- back-link always returns to parent category page, not generic apps root when on subcategory

## Clone requirement
Apps must feel like a ranking directory, not an app store checkout flow.
