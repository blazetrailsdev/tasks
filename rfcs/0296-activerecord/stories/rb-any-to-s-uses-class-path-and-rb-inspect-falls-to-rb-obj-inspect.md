---
title: "Serialized and NullPool inspect tests assert the full class path through rbInspect"
status: draft
updated: 2026-12-07
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

ruby-compat's `rbAnyToS` and `inspectValue` now name a class by its full Ruby
path and fall through to `rbObjInspect` (trails#9019, trails#9026). Two tests
written to tolerate the old answers are left. Checked against trails `296bd62ad9` on 2026-12-28.

- `packages/activerecord/test/cases/type/serialized.trails.test.ts:112` matches
  `/^#<(ActiveRecord::Type::)?Serialized:0x…/`, accepting the bare name. Ruby
  prints `#<ActiveRecord::Type::Serialized:0x…`
  (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/type/serialized.rb:34`).
- `packages/activerecord/test/cases/connection-pool.trails.test.ts:1358` reads
  `rbObjInspect(pool)` where the test means `rbInspect`.

A class's path comes from its package's generated table
(`pnpm parity:class-paths`) once the package entry is loaded. Do not add a
namespace seat to get it.

## Acceptance criteria

- [ ] The `Serialized` test asserts `#<ActiveRecord::Type::Serialized:0x` only.
- [ ] The `NullPool` test calls `rbInspect(pool)`.
