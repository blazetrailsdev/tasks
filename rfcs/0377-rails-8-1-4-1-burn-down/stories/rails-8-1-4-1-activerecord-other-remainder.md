---
title: "Finish activerecord (other) burn-down to rails v8.1.4.1: encrypted fixtures and remaining added tests"
status: ready
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: burn-down
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 900
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Left over from `rails-8-1-4-1-activerecord-other` (RFC 0377). That PR re-verified and pinned 13 of the 15 Ruby files and cleared every ledgered changed test. Two kinds of work remain.

### `encryption/encrypted_fixtures.rb` (still in the bump ledger)

Rails 8.1 extracts `EncryptedFixtures#encrypt` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/encryption/encrypted_fixtures.rb:32-40`). It deserializes the encrypted value through `model_class.columns_hash[name].cast_type`, which is what makes JSON columns hold encrypted fixtures. trails' `Column` (`packages/activerecord/lib/connection-adapters/column.ts`) has no `castType`. Rails 8.1 `column.rb:10,20-22` takes `cast_type` as the second positional argument of `initialize` and exposes it through `attr_reader`. Port `Column#cast_type`, or find where it went, then port `encrypt` and its two callers (`encrypt_fixture_data`, `process_preserved_original_columns`) in `packages/activerecord/lib/encryption/encrypted-fixtures.ts`. Then run `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin encryption/encrypted_fixtures.rb --package activerecord` and port `EncryptableFixtureTest > fixtures for json columns get encrypted automatically` (`vendor/rails/v8.1.4.1/activerecord/test/cases/encryption/encrypted_fixtures_test.rb`).

### Upstream-added tests not yet ported

- `job-checkpoints.test.ts`: JobCheckpointTest > checkpoints in transactions raise / checkpoints outside transactions complete (`activerecord/test/activejob/job_checkpoints_test.rb`)
- `collection-cache-key.test.ts`: cache_key for a loaded relation with a NULL timestamp matches the unloaded key; insert_all will update cache_key; upsert_all will update cache_key
- `excluding.test.ts`: result set does not include excluded records for a composite primary key model / from a query for a composite primary key model
- `inheritance.test.ts`: InheritanceComputeTypeTest > inheritance new with subclass after adding type column and resetting schema cache
- `instrumentation.test.ts`: payload name on eager load; payload affected rows; payload affected rows cascade
- `message-pack.test.ts`: roundtrips time attribute
- `serialized-attribute.test.ts`: json type hash default value; json symbolize names returns symbolized names (both classes); changed in place compare serialized representation; changed in place compare deserialized representation when comparable is set (WithYamlSafeLoad)
- `strict-loading.test.ts`: on lazy loading and strict loading with pluck; preload audit logs are strict loading with pluck
- `structured-event-subscriber.test.ts`: all 10 tests (`structured_event_subscriber_test.rb`; needs `ActiveRecord::StructuredEventSubscriber`)
- `test-case.test.ts`: TestCaseLeakCheckTest > check connection leaks does not report connections held for (async) reaper maintenance
- `timestamp.test.ts`: the four cpk touching tests (`timestamp_test.rb`)

## Acceptance criteria

- [ ] `encryption/encrypted_fixtures.rb` converged and pinned; its two rows are gone from `vendor/rails/bump-ledger/pairs/activerecord.json`.
- [ ] Each test listed above is ported under its Rails name, or parked with a PERMANENT-SKIP line giving the reason, or split into its own story where it needs an unported feature.
