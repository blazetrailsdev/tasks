---
title: "Serialize Active Record models"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: core
packages: ["active-model-serializers"]
deps: ["ams-associations"]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Upstream runs only the lint tests and some cache tests against real records. Here the difference
between a record and a plain object matters more, because associations are promises.

The tables go in the package's own test schema, as in `packages/aasm/test/`. They are upstream's,
with upstream's names.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/test/fixtures/`:

- `active_record.rb` (101 lines)

`vendor/active_model_serializers/v0.10.16/test/`:

- `active_record_test.rb` (7 lines)

## Acceptance criteria

- [ ] The `ARModels` cases of `associations_test.rb` are added.
- [ ] A model with `belongsTo`, `hasOne`, `hasMany`, `hasManyThrough` and a polymorphic `belongsTo` serializes with nothing preloaded, on SQLite, PostgreSQL and MariaDB.
- [ ] The same render runs no association query when the associations were loaded with `includes`.
- [ ] Without `includes` it runs the same number of queries as the gem does in Ruby. The pull request gives both numbers.
- [ ] The package is in `SUITES` in `scripts/ci/sql-lanes.mjs`, and `activerecord` is an optional peer.
