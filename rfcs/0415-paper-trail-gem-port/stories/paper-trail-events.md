---
title: "paper-trail: Create, Update and Destroy events"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-core
packages: ["paper-trail"]
deps: ["paper-trail-model-config"]
deps-rfc: []
est-loc: 480
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:08Z"
assignee: "paper-trail-events"
blocked-by: null
---

## Context

Events decide whether a change is worth recording and build the row's data.

- `only`, `ignore` and `skip`: `lib/paper_trail/events/base.rb:108-165`, `:245-270`.
- Metadata from the model and the controller: `:189-243`. In `meta`, `":name"` calls a
  method and `"name"` is a literal (`:218-229`).
- `item_subtype`: `:178-184`.
- Dirty tracking: `packages/activerecord/lib/attribute-methods/dirty.ts:32,39,62`.
  Inside an after callback the gem reads the saved change, otherwise the pending one.
- `timestampAttributesForUpdateInModel`: `packages/activerecord/lib/timestamp.ts:88`.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/events/base.rb` (343 lines)
- `lib/paper_trail/events/create.rb` (32 lines)
- `lib/paper_trail/events/update.rb` (76 lines)
- `lib/paper_trail/events/destroy.rb` (42 lines)

## Acceptance criteria

- [ ] The four files are ported.
- [ ] A `meta` function, an `only` / `ignore` condition and a callable `whodunnit` may answer a promise, and the row holds the resolved value.
- [ ] A `meta` value of `":name"` calls the method and `"name"` is stored as it is.
- [ ] A condition that resolves to `false` keeps the attribute out. The test fails if the promise is not awaited.
- [ ] Metadata naming a real attribute raises the gem's `InvalidOption` message.
