---
title: "trails-tsc types an enum attribute's reader as its label union | null"
status: closed
updated: 2026-12-14
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Already fixed: activerecord-cli's enumAttributeLine (lib/type-virtualization/synthesize.ts) types the enum reader as its label union plus null and the writer as labels plus values; virtualize.trails.test.ts covers the hyphenated in-progress label."
---

## Context

trailmap's `Story` declares `this.enum("status", { draft: "draft", ..., closed: "closed" })` (trailmap `app/models/story.ts`), yet `story.status` is still typed as the column's plain `string`. trailmap#221 had to hand-write `declare status: StoryStatus | null` to get the label union. Rails' reader returns `mapping.key(value)` (activerecord/lib/active_record/enum.rb:190-192): one of the declared labels, or nil.

## Acceptance criteria

- trails-tsc (or the enum's own typing) types a model's enum attribute reader as the union of its declared labels `| null`, with no hand-written `declare`.
- The writer accepts that union.
- A test in trails covers an enum with a hyphenated label (`"in-progress"`).
