# Data Contracts

## Model entity
- id / slug
- displayName
- providerSlug
- description
- releaseDate
- knowledgeCutoff
- contextWindow
- pricing
- capabilities[]
- policyBadges[]
- categories[]
- externalLinks
- usageMetrics
- providerStats[]

## Provider entity
- slug
- name
- region
- modelCount
- freeModelCount
- policy flags
- daily/monthly traffic metrics
- supportedCapabilities[]

## Activity series
- period
- groupingKey
- spend
- promptTokens
- completionTokens
- reasoningTokens
- requests
- byokEstimatedSpend
- bucketSeries[]

## Log generation entity
- id
- createdAt
- model
- provider
- apiKeyId/hash
- creator
- requestMetadata
- cost
- promptTokens
- completionTokens
- reasoningTokens
- promptContent? nullable
- completionContent? nullable

## Preset entity
- id
- name
- description
- models[]
- providerRules
- systemPrompt
- generationParams
- assignments[]
