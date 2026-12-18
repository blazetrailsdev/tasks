---
title: "Chat: a seed of about 500 messages that reads like a team in use"
status: ready
updated: 2026-12-18
rfc: "0262-campfire-port"
cluster: campfire-app
packages: [examples]
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator request, 2026-12-18: the chat app appears in the website playground with enough seed data to feel like a chat that is in use. Rulings the same day: the playground runs `examples/chat` itself, not a trimmed copy; the seed is small (about 500 messages); the stories live in RFC 0262.

`examples/chat` has no `db/seeds.ts`, and upstream has no seeds either (`vendor/campfire/v1.5.13/db/` holds only `schema.rb` and migrations; development uses fixtures). The `performance` environment seeds 10,000 identical users for load, which reads nothing like a real chat. The playground bakes `db/seeds.ts` into the app's SQLite image (`packages/website/playground/scripts/images.ts`, `rbFLoad` of `db/seeds.ts`), so the same file serves `bin/trails db:seed` under Node and the playground.

## Acceptance criteria

- [ ] `db/seeds.ts` creates the account and about 10 people with names, bios and avatars, one of them the administrator, and one bot
- [ ] About 5 rooms of both kinds (open and closed) and a few direct-message rooms, with memberships that differ from room to room
- [ ] About 500 messages spread over two weeks of working hours, in conversations that read as real ones: questions and answers, a decision, a launch, small talk; written for this seed, not lorem ipsum, with no real people or companies
- [ ] The seed uses the app's features: @mentions, boosts, links, rich text (bold, lists, code), a handful of small image attachments, and unread rooms for the signed-in user
- [ ] Every attachment and avatar is generated or committed in the repo, small (the whole seed's files under 2 MB), and loads with no network access; link previews are stored, not fetched
- [ ] The seed is deterministic: two runs give the same rows, and its timestamps are relative to the time it runs, so the history always ends "today"
- [ ] It runs through the app's models (not raw SQL), so callbacks, search indexing and counters are set as they would be in use
- [ ] `bin/trails db:seed` loads it into a development database in under 10 seconds, and the README says how to sign in as the seeded users

## Notes

The file is app code with no upstream counterpart; give it a receipt saying so.
