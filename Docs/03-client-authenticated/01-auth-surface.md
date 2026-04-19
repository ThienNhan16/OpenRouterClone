# Auth Surface

## Entry routes
- `/sign-in`
- `/sign-up`
- auth callback routes

## Sign-in/sign-up requirements [VERIFIED]
- email-based auth flow visible publicly
- sign-up includes consent to Terms and Privacy
- auth pages use same header family as public pages

## Post-login destinations
Depending on CTA source:
- `Get API Key` -> keys/settings flow
- `Credits` link -> credits page
- docs/support links remain public

## Access gating
When unauthenticated user hits authenticated page:
- show sign-in screen, not generic 404
- preserve redirect target

## Account contexts
- personal account
- organization/workspace context

## User menu expected items [INFERRED strong]
- profile/account
- preferences/settings
- credits
- keys
- activity
- logs
- organization switcher
- sign out
