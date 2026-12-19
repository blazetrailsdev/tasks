---
title: "activerecord: un-skip invalid json can be updated"
status: in-progress
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: activerecord-tests
packages:
  - "activerecord"
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: trails#11574
claim: "2026-12-19T15:25:56Z"
assignee: "activerecord-unskip-non-permanent-skips"
blocked-by: null
closed-reason: null
---

## Context

These `it.skip`/`test.skip` calls carry no `PERMANENT-SKIP` marker, so they count against parity (`parity:test --package activerecord` on `3d2c9df2a7`).

- `adapters/sqlite3/json_test.rb → packages/activerecord/test/cases/adapters/sqlite3/json.test.ts:`
  - L47: invalid json can be updated

The other four skips this story first listed are owned by their blocker stories: `async load has many` / `belongs to` / `has one` by `association-async-load-target-uses-async-executor` (Rails `association.rb:198` stores a Promise target and publishes the event at the reader), and `scheduled?` by `load-async-mixed-pool-scheduled-test-needs-a-synchronous-null-executor-load` (fails on PostgreSQL at `load_async_test.rb:614`, trails#11574 CI).

## Acceptance criteria

- [ ] Un-skip `invalid json can be updated` and pass it.
- [ ] `pnpm parity:test --package activerecord` shows no non-permanent skip for this test.
