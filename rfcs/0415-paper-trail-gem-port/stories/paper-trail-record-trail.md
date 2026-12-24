---
title: "paper-trail: RecordTrail, which records versions and walks history"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-core
packages: ["paper-trail"]
deps: ["paper-trail-events", "paper-trail-reifier"]
deps-rfc: []
est-loc: 640
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:32Z"
assignee: "paper-trail-record-trail"
blocked-by: null
---

## Context

The per-record object behind `record.paperTrail`. Callbacks call it to write versions,
and apps call it to read history.

- Recording: `lib/paper_trail/record_trail.rb:58-135`, `:204-280`, `:316-332`.
- Failure handling follows `config.version_error_behavior` (`:295-314`): `legacy` raises
  on create and logs otherwise; the others are `log`, `exception` and `silent`.
- `versions.reset` after a rollback is synchronous
  (`packages/activerecord/lib/associations/collection-proxy.ts:365`).
- Callbacks: `packages/activerecord/lib/callbacks.ts`, `transactions.ts:206`
  (`afterRollback`). `on_destroy :after` raises unless
  `belongs_to_required_by_default` is off (`lib/paper_trail/model_config.rb:141-153`).
- `if` and `unless` may answer promises (RFC § Design 2).

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/record_trail.rb` (342 lines)
- `lib/paper_trail/model_config.rb:39-106`, `:141-153` (the `on_*` methods)
- `lib/paper_trail/has_paper_trail.rb:83-90` (the record's `paper_trail`)

## Acceptance criteria

- [ ] `hasPaperTrail` now records. `onCreate`, `onUpdate`, `onDestroy` and `onTouch` register the callbacks Rails gets, in the same order, and each returns the promise it starts.
- [ ] All three are ported. Every method that saves or queries is awaited by its caller, and `pnpm parity:promises` stays at zero.
- [ ] Tests with one versioned table cover create, update, destroy before and after, touch, `saveWithVersion` and `updateColumns`.
- [ ] A rolled-back save leaves no version in the table or on the loaded association.
- [ ] All four error behaviours are tested on create and on update.
- [ ] `versionAt` and `versionsBetween` answer records, not versions.
