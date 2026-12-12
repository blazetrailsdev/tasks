---
title: "Converge the rails 8.1 flip skips the first convergence PR left"
status: done
updated: 2026-12-11
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11356
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Split from `converge-rails-8-1-flip-skips`, whose PR converged the arel
`Function#alias` removal (`activerecord/lib/arel/nodes/function.rb`, `dot.rb`,
`to_sql.rb`), SQLite's dropped `quoted_true` / `quoted_false`
(`sqlite3/quoting.rb`), `ActiveSupport.to_time_preserves_timezone`
(`active_support.rb:124-137`), ActiveJob's `ExecutionState`
(`activejob/lib/active_job/execution_state.rb`) and
`ExplainRegistry::Subscriber` (`explain_registry.rb:11-53`). The receipts left
on units Rails 8.1 removed or moved now name this story:

- `Normalization` moved to ActiveModel
  (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/attributes/normalization.rb`;
  `activerecord/lib/active_record/attributes.rb:10` includes it). Port it as
  `packages/activemodel/lib/attributes/normalization.ts`, with
  `normalized_attribute_changed_in_place?`, port
  `activemodel/test/cases/attributes/normalization_test.rb`, delete
  `packages/activerecord/lib/normalization.ts`.
- `AbstractPool` and the pool receipts in
  `packages/activerecord/lib/connection-adapters/abstract/connection-pool.ts`,
  and `HashConfig#pool` → `max_connections` / `min_connections`
  (`activerecord/lib/active_record/database_configurations/hash_config.rb:73-85`).
- `LoadInterlockAwareMonitor*`
  (`packages/activesupport/lib/concurrency/load-interlock-aware-monitor.ts`),
  removed in 8.1.
- test-unit `PluginGenerator`
  (`packages/trailties/lib/generators/test-unit/plugin/plugin-generator.ts`),
  and `routes-reloader.ts:30`.
- The remaining activerecord receipts: `abstract-adapter.ts:761`,
  `mysql/schema-definitions.ts:42,49`, `mysql/schema-statements.ts:480`,
  `postgresql-adapter.ts:1585`, `postgresql/schema-statements.ts:1579`,
  `dynamic-matchers.ts:42,70,72`, `table-metadata.ts:107-128`,
  `tasks/database-tasks.ts:937`.
- `BUMP_PENDING_FIXTURES` in `scripts/fixtures-compare/compare.ts:163-170`.

## Acceptance criteria

- Every receipt and list entry naming this story is gone, each unit converged
  to its v8.1.4.1 body.
- `git grep converge-rails-8-1-flip-skips-remainder` is empty.
