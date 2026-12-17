---
title: "Finish activerecord (other) burn-down to rails v8.1.4.1: encrypted fixtures and remaining added tests"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: burn-down
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 900
priority: null
pr: trails#11516
claim: "2026-12-17T00:30:59Z"
assignee: "rails-8-1-4-1-activerecord-other-remainder"
blocked-by: null
closed-reason: null
---

## Context

Left over from `rails-8-1-4-1-activerecord-other` (RFC 0377). That PR re-verified and pinned 13 of the 15 Ruby files and cleared every ledgered changed test. Two kinds of work remain.

### `encryption/encrypted_fixtures.rb` (still in the bump ledger)

Rails 8.1 extracts `EncryptedFixtures#encrypt` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/encryption/encrypted_fixtures.rb:32-40`). It deserializes the encrypted value through `model_class.columns_hash[name].cast_type`, which is what makes JSON columns hold encrypted fixtures. trails' `Column` (`packages/activerecord/lib/connection-adapters/column.ts`) has no `castType`. Rails 8.1 `column.rb:10,20-22` takes `cast_type` as the second positional argument of `initialize` and exposes it through `attr_reader`. Port `Column#cast_type`, or find where it went, then port `encrypt` and its two callers (`encrypt_fixture_data`, `process_preserved_original_columns`) in `packages/activerecord/lib/encryption/encrypted-fixtures.ts`. Then run `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin encryption/encrypted_fixtures.rb --package activerecord` and port `EncryptableFixtureTest > fixtures for json columns get encrypted automatically` (`vendor/rails/v8.1.4.1/activerecord/test/cases/encryption/encrypted_fixtures_test.rb`).

### Upstream-added tests not yet ported, with the blocker for each

- `excluding.test.ts`: the two composite-primary-key tests. `excluding!` is `where(primary_key => ids).invert` (`relation/query_methods.rb:1616-1620`). trails' `excludingBang` (`packages/activerecord/lib/relation/query-methods.ts`) and where-clause builder do not support an Array primary key used as a hash key, so they emit `"cpk_books"."[...]"`. `RelationHandler` also raises "Cannot map composite primary key".
- `inheritance.test.ts`: InheritanceComputeTypeTest > inheritance new with subclass after adding type column and resetting schema cache. After `Company.reset_column_information`, `Firm.new.type` reads `undefined`: the subclass keeps its stale schema memo.
- `instrumentation.test.ts`: payload affected rows, and payload affected rows cascade. These need SQLite3's 8.1 `perform_query` to set `notification_payload[:affected_rows]` (`connection_adapters/sqlite3/database_statements.rb:86-131`), which story `rails-8-1-4-1-activerecord-sqlite3` owns.
- `job-checkpoints.test.ts`: JobCheckpointTest > checkpoints in transactions raise, and checkpoints outside transactions complete. These need ActiveJob continuations (`activerecord/lib/active_record/railties/job_checkpoints.rb`).
- `structured-event-subscriber.test.ts`: all 10 tests. These need `ActiveRecord::StructuredEventSubscriber`.
- `test-case.test.ts`: TestCaseLeakCheckTest > check connection leaks does not report connections held for (async) reaper maintenance.
- `encryption/encrypted-fixtures.test.ts`: fixtures for json columns get encrypted automatically. This needs `encrypt` and `Column#cast_type`, described above.

## Acceptance criteria

- [ ] `encryption/encrypted_fixtures.rb` converged and pinned; its two rows are gone from `vendor/rails/bump-ledger/pairs/activerecord.json`.
- [ ] Each test listed above is ported under its Rails name, or parked with a PERMANENT-SKIP line giving the reason, or split into its own story where it needs an unported feature.
