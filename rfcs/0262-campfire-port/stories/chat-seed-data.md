---
title: "Chat: a seed of about 500 messages that reads like a team in use"
status: in-progress
updated: 2026-12-19
rfc: "0262-campfire-port"
cluster: campfire-app
packages: [examples]
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11568
claim: "2026-12-18T23:40:25Z"
assignee: "chat-seed-data"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design, "Chat in the playground", records the operator's request and rulings of 2026-12-18.

`examples/chat` has no `db/seeds.ts`, and upstream has none either (`vendor/campfire/v1.5.13/db/` holds only `schema.rb` and migrations; development uses fixtures). The `performance` environment seeds 10,000 identical users for load, which reads nothing like a real chat. The same file serves `bin/trails db:seed` under Node and the playground's database image (`playground-image-builder-boots-the-app`).

## Acceptance criteria

- [ ] `db/seeds.ts` creates the account and about 10 people with names, bios and avatars, one of them the administrator, and one bot
- [ ] About 5 rooms of both kinds (open and closed) and a few direct-message rooms, with memberships that differ from room to room
- [ ] About 500 messages spread over two weeks of working hours, in conversations that read as real ones: questions and answers, a decision, a launch, small talk; written for this seed, not lorem ipsum, with no real people or companies
- [ ] The seed uses the app's features: @mentions, boosts, links, rich text (bold, lists, code), a handful of small image attachments, and unread rooms for the first seeded user
- [ ] Avatars and attachments are committed in the repo and small (all of them under 2 MB together), and each is already the size it is shown at: the playground shows images without variants. Link previews are stored, not fetched. Nothing needs network access
- [ ] Timestamps are offsets from the moment the seed runs, so `bin/trails db:seed` gives history ending now (the playground image shifts them on open: `chat-playground-example`)
- [ ] Deterministic: two runs give the same people, rooms, memberships, message bodies, authors, attachments and time offsets. Ids, password salts and digests, session and bot tokens, and absolute timestamps may differ
- [ ] It runs through the app's models (not raw SQL), so callbacks, rich text, search indexing and counters are set as they would be in use
- [ ] `bin/trails db:seed` loads it into a development database, and the README says how to sign in as the seeded users; loading it in under 10 seconds is `chat-seed-under-ten-seconds` (operator ruling, 2026-12-18)

## Notes

The file is app code with no upstream counterpart; give it a receipt saying so.
