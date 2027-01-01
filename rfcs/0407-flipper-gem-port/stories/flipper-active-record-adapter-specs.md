---
title: "flipper: port the ActiveRecord adapter specs on SQLite, PostgreSQL and MySQL"
status: in-progress
updated: 2027-01-01
rfc: "0407-flipper-gem-port"
cluster: flipper-adapters
packages: ["flipper"]
deps: ["flipper-active-record-generator", "flipper-memory-adapter-specs", "flipper-sync-adapter"]
deps-rfc: []
est-loc: 510
priority: null
pr: trails#12143
claim: "2027-01-01T01:10:18Z"
assignee: "flipper-active-record-adapter-specs"
blocked-by: null
closed-reason: null
---

## Context

Upstream runs the same examples against all three databases: 305 examples from
one file. The tables come from the generator's migration template.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/adapters/active_record_spec.rb` (512 lines, 305 examples)
- `test/adapters/active_record_test.rb` (130 lines)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
- [ ] All three databases run in trails' adapter lanes.
- [ ] A trails test reads a SQLite file written by the Ruby gem and gets the
      same answer for every gate (RFC § Design 7).
