---
title: "trailmap: comments, scripts and story prose left stale by the connectsTo change"
status: draft
updated: 2026-12-29
rfc: "0136-trailmap"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Left over from the review of trailmap#309:

- `scripts/boot-probe.ts:24-26` says the hub pool is "established by `config/initializers/hub-database.ts`". `app/models/hub.ts` connects it now.
- `test/initializers/hub-database.test.ts:54` calls the missing-variable failure "the deployed `ConnectionNotDefined`", which an unset hub no longer raises.
- `rails/DEVIATIONS.md` "trails: prepare callbacks are not awaited" is still listed as open with "Story to file". trails#10232 (`boot-awaits-prepare-callbacks-that-return-a-promise`) fixed it.
- `scripts/parity-sync.ts:55` and `scripts/drive-e2e-parity.ts:31` pass `"all"` to `clearAllConnectionsBang`, which does the same as no argument (`connection-handler.ts` `eachConnectionPool`).
- The story `hub-and-stats-connect-through-connects-to` still asks for `connectsTo` in the class bodies and for the initializers to be deleted. `connectsTo` stays async (`connects-to-is-synchronous-and-callable-from-a-class-body`, closed PERMANENT), so the calls follow the class bodies, and the two initializer files remain for the boot check and the column warm-up.

## Acceptance criteria

- The comments and the DEVIATIONS entry describe the code as it is.
- The two scripts call `clearAllConnectionsBang()` with no argument.
- The story's prose matches what shipped.
