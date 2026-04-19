# Credits, Billing, BYOK

## Credits page
### Route
`/settings/credits`

### Core functions [VERIFIED]
- show current balance
- manual top-up
- auto top-up
- purchase history / credit events
- refund action for eligible recent purchases

## Credits page anatomy
1. balance hero
2. top-up controls
3. payment methods area
4. purchase history list
5. help/disclaimer block

## Billing facts to reflect in UI copy
- provider pricing is passed through without markup on inference
- OpenRouter charges a small fee when purchasing credits
- pay-as-you-go supports cards, crypto, bank transfer per pricing/support context
- unused credits may expire after one year per terms

## BYOK surface [VERIFIED from docs]
### Core behaviors
- store provider keys encrypted
- prioritize BYOK when available
- optionally fall back to OpenRouter credits
- BYOK carries a small percentage fee deducted from OpenRouter credits
- fee waived for first 1M BYOK requests/month

### Suggested UI modules
- BYOK providers list
- connected status
- add/edit/remove provider key
- routing priority explanation
- fee explanation banner

## Org/billing notes
- enterprise may use invoicing/POs
- procurement options differ by plan
