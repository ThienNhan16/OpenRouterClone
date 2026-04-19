# Chat / Chat Playground

## Route
`/chat`

## Public role
Entry point để dùng model trực tiếp, nhất là free router / playground-style usage.

## Verified hints from support/docs
- chatroom exists and can be used before/alongside API usage
- conversations are stored locally on device and can be export/import from chatroom settings
- report feedback is available from chatroom and activity page
- free-model router has a guide specifically for Chat Playground

## Screen anatomy [INFERRED strong]
1. left sidebar conversation list
2. top bar with model selector / room actions
3. main transcript area
4. composer with attachment/tool affordances
5. right settings sheet or modal

## Must-have actions
- create chat
- rename conversation
- delete conversation
- export conversations
- import conversations
- model selector
- settings/preferences entry
- report feedback on a generation

## Empty state
- featured models or free router suggestions
- quick actions to start with `openrouter/free`
- docs/help links

## Local-first data rule
Per support FAQ, clone chat should support local conversation persistence and explicit export/import.
