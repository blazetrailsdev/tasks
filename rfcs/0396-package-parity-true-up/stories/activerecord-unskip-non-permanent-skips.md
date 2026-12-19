---
title: "activerecord: un-skip 5 non-permanent skipped tests"
status: in-progress
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: activerecord-tests
packages:
  - "activerecord"
deps: []
deps-rfc: []
est-loc: 75
priority: null
pr: trails#11574
claim: "2026-12-19T15:25:56Z"
assignee: "activerecord-unskip-non-permanent-skips"
blocked-by: null
closed-reason: null
---

## Context

These `it.skip`/`test.skip` calls carry no `PERMANENT-SKIP` marker, so they count against parity (`parity:test --package activerecord` on `3d2c9df2a7`).

- `associations/has_many_associations_test.rb → packages/activerecord/test/cases/associations/has-many-associations.test.ts:`
  - L3926: async load has many
- `associations/belongs_to_associations_test.rb → packages/activerecord/test/cases/associations/belongs-to-associations.test.ts:`
  - L2397: async load belongs to
- `associations/has_one_associations_test.rb → packages/activerecord/test/cases/associations/has-one-associations.test.ts:`
  - L1298: async load has one
- `relation/load_async_test.rb → packages/activerecord/test/cases/relation/load-async.test.ts:`
  - L628: scheduled?
- `adapters/sqlite3/json_test.rb → packages/activerecord/test/cases/adapters/sqlite3/json.test.ts:`
  - L47: invalid json can be updated

## Acceptance criteria

- [ ] Implement each test (and the source it needs), or, if Node genuinely cannot express it, mark it `PERMANENT-SKIP` with a runtime-facts reason.
- [ ] `pnpm parity:test --package activerecord` shows no non-permanent skips in these files.
