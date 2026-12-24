---
title: "Check changeColumn: numbers, times and network types"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-checks
packages: ["strong-migrations"]
deps: ["strong-migrations-checks-change-column-text"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11811
claim: "2026-12-24T18:28:34Z"
assignee: "strong-migrations-checks-change-column-numeric-and-time"
blocked-by: null
---

## Context

Upstream: the `numeric`, `datetime`, `timestamp`, `timestamptz`, `time`, `interval` and
`inet` arms of `change_type_safe?` (`adapters/postgresql_adapter.rb:53-133`),
`datetime_type` and `time_zone` (`:208-222`), and `test/change_column_test.rb:102-196`.
Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

## Acceptance criteria

- [ ] The remaining arms are ported, so `changeTypeSafe` is complete.
- [ ] The 18 remaining cases of `change_column_test.rb` pass on PostgreSQL.
- [ ] `timestamps_non_utc` sets the connection's time zone and restores it.
