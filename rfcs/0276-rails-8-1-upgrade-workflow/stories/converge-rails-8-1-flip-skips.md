---
title: "Converge the gate rows the rails 8.1 flip skipped"
status: in-progress
updated: 2026-12-11
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11356
claim: "2026-12-11T15:44:03Z"
assignee: "converge-rails-8-1-flip-skips"
blocked-by: null
closed-reason: null
---

## Context

The rails v8.1.4.1 flip (trails#11259) leaves gate rows on units Rails 8.1
changed, removed or moved where no bump-ledger arm reaches them. To land the
flip green, each is skipped with a receipt or baseline row naming this story.
This story converges every one of them, and deletes each receipt and row:

- `ActiveSupport.to_time_preserves_timezone` / `=`
  (`vendor/rails/v8.1.4.1/activesupport/lib/active_support.rb:124-137`): warn,
  then read / write the ivar; drop the coupling to
  `DateAndTime::Compatibility.preserve_timezone`, which 8.1 deletes, and port
  8.1's `core_ext/date_and_time_compatibility_test.rb`. Call-mismatch baseline
  row in `packages/activesupport/parity/call-mismatches-exclude/`.
- Extra-surface rows (activerecord, arel) and class-path walked exports that
  8.1 removed or moved (`Normalization` → ActiveModel
  `attributes/normalization.rb`, `ExplainSubscriber`, `AbstractPool`,
  `LoadInterlockAwareMonitor*`, ActiveJob `Timezones` / `Translation`,
  test-unit `PluginGenerator`): each is `@noRailsEquivalent CONVERGEABLE` on
  this story. `AzureStorageService` is not one of them: RFC 0265 keeps it
  (`activestorage-azure-rails-8-1-extension-marker`).
- Query Parity fixtures in known-gaps: SQLite booleans `TRUE` / `FALSE`
  (8.1 sqlite3 quoting) and Arel table aliases written with `AS`.
- `HashConfig#pool` → `max_connections` / `min_connections`
  (`activerecord/lib/active_record/database_configurations/hash_config.rb:73-85`).

## Acceptance criteria

- Every receipt, baseline row, known-gap entry and raised mark naming this
  story is gone, the code converged to the v8.1.4.1 body.
- `git grep converge-rails-8-1-flip-skips` is empty.
