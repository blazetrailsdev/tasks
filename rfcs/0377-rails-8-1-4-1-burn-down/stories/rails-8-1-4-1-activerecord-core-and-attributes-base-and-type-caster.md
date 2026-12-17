---
title: "rails-8-1-4-1-activerecord-core-and-attributes-base-and-type-caster"
status: blocked
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-17T00:08:30Z"
assignee: "rails-8-1-4-1-activerecord-base-tests-remaining"
blocked-by: "base.rb enum/lock! rows wait on rails-8-1-4-1-activerecord-persistence-and-transactions; Normalization-via-Attributes waits on activemodel-normalization-and-dirty-are-concerns. type_caster/connection.rb already converged; base.rb explain/connects_to/delegated_type/hash pinned in the bundle PR."
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-activerecord-core-and-attributes`, which converged every file in its ledger slice except these two, because each depends on a sibling story's unported 8.1 change.

- `type_caster/connection.rb` `type_for_attribute`
  (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/type_caster/connection.rb:20-24`)
  now calls `column.fetch_cast_type(c)`, which is
  `@cast_type || connection.lookup_cast_type(sql_type)`
  (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/column.rb:31-34`).
  `Column`'s `@cast_type` ivar lands with `rails-8-1-4-1-activerecord-connection-adapters`
  (its `initialize` / `init_with` / `encode_with` rows). TS: `packages/activerecord/lib/type-caster/connection.ts:27-31`.
- `base.rb`'s eight drift rows (`_enum`, `assert_valid_enum_definition_values`,
  `collecting_queries_for_explain`, `connects_to`, `delegated_type`,
  `detect_enum_conflict!`, `hash`, `lock!`) are the same bodies the
  ledger also lists under `enum.rb`, `explain.rb`, `connection_handling.rb`,
  `delegated_type.rb`, `locking/pessimistic.rb` (and `core.rb`'s `hash`, done).
  They can only be re-pinned once those stories have converged them.
- `base.rb` also drops `include Normalization`
  (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/base.rb:329-332`); 8.1's
  `ActiveRecord::Attributes` includes `ActiveModel::Attributes::Normalization`
  instead (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attributes.rb:10`).
  trails' `base.ts` still has `include(Base, Normalization)`.

## Acceptance criteria

- [ ] `TypeCaster::Connection#typeForAttribute` calls `column.fetchCastType(connection)`; `Column#fetchCastType` ported.
- [ ] `Normalization` is included through `Attributes` as `attributes.rb:10` does, not on `Base`.
- [ ] After the sibling stories land, `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin base.rb --package activerecord` and `--pin type_caster/connection.rb`.
- [ ] `vendor/rails/bump-ledger/rails.json` holds no `base.rb` / `type_caster/connection.rb` row for activerecord.
