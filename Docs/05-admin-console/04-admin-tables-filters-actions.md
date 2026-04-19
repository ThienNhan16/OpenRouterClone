# Admin Tables, Filters, Actions [ADMIN-PROPOSED]

## Table conventions
Every admin list should support:
- keyword search
- status filter
- date range filter
- sort
- pagination
- bulk select
- export CSV

## Row action conventions
- view detail
- edit
- disable/enable
- archive/delete when safe
- copy id/slug

## Destructive flow rules
- require modal confirmation
- show irreversible consequences
- optionally require typing entity name for high-risk deletes
