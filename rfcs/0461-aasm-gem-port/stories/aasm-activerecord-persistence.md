---
title: "Active Record: initial state, saving and enums"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-activerecord
packages: ["aasm"]
deps: ["aasm-overlapping-records"]
deps-rfc: []
est-loc: 750
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:41Z"
assignee: "aasm-activerecord-persistence"
blocked-by: null
closed-reason: null
---

## Context

An Active Record model with a machine, end to end: the initial state, `runBang()` saving inside
a transaction, scopes, the validation that the state is known, and enum columns (RFC § 7).
Later stories port the rest of the specs for this code.

- The module reads `RecordInvalid` from `TopLevel.ActiveRecord`, so the core gains no dependency.
- **`noDirectAssignment`** defines the column's setter on the class. The generated accessor holds
  both the reader and the writer, so the port defines both, and `super` must still reach the
  generated ones.
- `aasm_column_looks_like_enum` reads the column's type when a state is written. The schema is
  loaded by then.

The spec is split by line range across three stories. This one starts it.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/lib/aasm/persistence/`:

- `base.rb` (50 lines)
- `orm.rb` (99 lines)
- `active_record_persistence.rb` (111 lines)

`vendor/aasm/v6.0.0/spec/`:

- `database.rb` (48 lines)
- `en.yml` (8 lines)

`vendor/aasm/v6.0.0/spec/unit/persistence/`:

- `active_record_persistence_spec.rb` (lines 1 to 303, 224 lines, 27 tests)

`vendor/aasm/v6.0.0/spec/models/active_record/`:

- `gate.rb` (26 lines)
- `with_enum.rb` (28 lines)
- `with_enum_without_column.rb` (32 lines)
- `with_true_enum.rb` (28 lines)
- `with_false_enum.rb` (22 lines)
- `false_state.rb` (28 lines)
- `reader.rb` (6 lines)
- `writer.rb` (6 lines)
- `transient.rb` (6 lines)
- `simple_new_dsl.rb` (27 lines)
- `derivate_new_dsl.rb` (5 lines)

## Acceptance criteria

- [ ] The package is in `SUITES` in `scripts/ci/sql-lanes.mjs`, and `activerecord` is an optional peer dependency.
- [ ] A model whose schema is not loaded yet can declare a machine.
- [ ] Trails-only: an invalid record's `runBang()` raises `RecordInvalid` while another record is inside `runWithoutValidationBang()`. Upstream saves it (RFC § 5).
- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
