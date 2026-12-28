---
title: "activerecord: retire SKIP_GROUPS' CheckPending entry, which hides ModelSchema.load_schema!"
status: ready
updated: 2026-09-30
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord"]
deps: ["activerecord-converge-schema-load-and-primary-key-convergeable-receipts"]
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A `SKIP_GROUPS` row skips `any_schema_needs_update?`, `db_configs_in_current_env` and `load_schema!`
**globally** ("CheckPending helpers depend on Rails.root, system("bin/rails …") …"). `load_schema!` is
not only `Migration::CheckPending#load_schema!` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/migration.rb:776`): it is also
`ModelSchema::ClassMethods#load_schema!` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/model_schema.rb:604`, the method CLAUDE.md § "Schema
reflection peeks at a warm cache" is built around), `CounterCache#load_schema!` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/counter_cache.rb:213`)
and `EncryptableRecord#load_schema!` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/encryption/encryptable_record.rb:126`). None is scored.
`CheckPending` itself (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/migration.rb:748-795`) is portable: trailties now has a Rails app root and
command runner.

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- The three `CheckPending` helpers are ported (`packages/activerecord/lib/migration.ts:1367-1412`), and `loadSchemaBang` exists in `model-schema.ts`, `counter-cache.ts` and `encryption/encryptable-record.ts`. The skip group is still in `parity/conventions.ts:17-22`.

## Acceptance criteria

- [ ] The `SKIP_GROUPS` row naming `any_schema_needs_update?`, `db_configs_in_current_env` and `load_schema!` (`parity/conventions.ts:17-22`) is deleted. The definitions are scored against their TS ports, and their call sets converge or are filed.
- [ ] `pnpm parity:api` activerecord global skip falls by the number of definitions the row hid.

## Verification

```bash
pnpm parity:api && pnpm parity:api:pins && pnpm vitest run packages/parity/test/conventions.test.ts
```
