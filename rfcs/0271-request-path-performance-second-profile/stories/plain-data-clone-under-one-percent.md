---
title: "_plainDataClone under 1% of busy CPU without per-key descriptors"
status: in-progress
updated: 2026-12-07
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 1
pr: trails#11239
claim: "2026-12-07T18:24:33Z"
assignee: "plain-data-clone-under-one-percent"
blocked-by: null
closed-reason: null
---

## Context

`_plainDataClone` (`packages/ruby-compat/lib/include.ts:1716`) serves `rbObjClone` for
`Relation#spawn` (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/relation/spawn_methods.rb:9`)
and `Relation#initialize_copy` (`relation.rb:97`). On the 2026-12-07 rig CPU pass (4,000 users,
trails `3969b3dc67`) it was 2.08% of busy CPU, the largest ruby-compat site. Both earlier stories
(`plain-data-clone-recover-cpu`, `plain-data-clone-without-per-key-descriptors`) are done, and
the second's rule stands: no descriptor object per key. A descriptor-reading own-key check was
tried in trails#11232 and reverted. It took `rbObjClone` of a feed Relation from 3,049 to 5,060
bytes per call.

## Acceptance criteria

- `_plainDataClone`'s busy-CPU share on a rig CPU pass at or under 1%, with no per-key descriptor
  allocation (bytes per `rbObjClone` of a Relation at or under 3,049).
- An `rbObjClone` bytes-and-time benchmark before and after, recorded in the story.
