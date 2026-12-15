---
title: "rails-8-1-4-1-activerecord-associations-remaining-tests"
status: in-progress
updated: 2026-12-15
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps:
  - rails-8-1-4-1-activerecord-associations
deps-rfc: []
est-loc: null
priority: null
pr: trails#11467
claim: "2026-12-15T14:49:45Z"
assignee: "rails-8-1-4-1-activerecord-associations-remaining-tests"
blocked-by: null
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-activerecord-associations`, whose PR re-verified the
association lib bodies against rails v8.1.4.1 and ported the CPK, counter-cache,
reflection, has_one and nested-attributes tests it added. These upstream-added
(or changed) tests remain unported:

- The `Deprecated*AssociationsTest` suites added by the deprecated-associations
  feature (`Associations::Deprecation` is already ported in
  `packages/activerecord/lib/associations/deprecation.ts`):
  - `vendor/rails/v8.1.4.1/activerecord/test/cases/associations/belongs_to_associations_test.rb` (`DeprecatedBelongsToAssociationsTest`, 16 tests)
  - `has_and_belongs_to_many_associations_test.rb` (`DeprecatedHasAndBelongsToManyAssociationsTest`, 4)
  - `has_many_associations_test.rb` (`DeprecatedHasManyAssociationsTest`, 6)
  - `has_many_through_associations_test.rb` (`DeprecatedHasManyThroughAssociationsTest`, 5)
  - `has_one_associations_test.rb` (`DeprecatedHasOneAssociationsTest`, 9)
  - `has_one_through_associations_test.rb` (`DeprecatedHasOneThroughAssociationsTest`, 5)
  - `nested_attributes_test.rb` (`NestedAttributesForDeprecatedAssociationsTest`, 2)
    These use the DATS models (`test/models/dats*.rb`; ours `packages/activerecord/test/models/dats*`).
- `belongs_to_associations_test.rb:1841` "skips parent presence check for composite foreign key if parent has not changed":
  Rails' `test/cases/helper.rb:43` sets `ActiveRecord.belongs_to_required_validates_foreign_key = false`
  before models load; trails' test setup keeps the `true` default
  (`packages/activerecord/lib/active-record.ts:57`), so the CPK model's presence validator queries.
  The model `Cpk::BookWithRequiredOrder` is already in `packages/activerecord/test/models/cpk.ts`.
- `eager_test.rb`: added "finding with includes on null composite belongs to association includes only once",
  "preloading has_many with cpk and explicit select"; changed "association loading notification",
  "base messages", "eager with multiple associations with same table has many and habtm".
- `has_many_through_associations_test.rb`: added "has many through unscope respects join model default scope"
  (exercises `Relation#table_name_qualified_unscope_values`, ported); changed
  "deleting from has many through a belongs to should not try to update counter".
- `has_many_through_disable_joins_associations_test.rb`: "ordered disable joins through with composite primary key source".
- `associations_test.rb`: "allocated record can see assocations", "belongs to a model with composite primary key sets inverse of",
  "belongs to a model with composite association primary key sets inverse of",
  `PreloaderTest` "preload with unpersisted records with composite foreign key no ops",
  "preload keeps built has many records with composite key no ops".
- `reflection_test.rb:229` "reflection klass for nested association with top level module" needs the
  `Nested::Child` model (`test/models/nested/`), not yet in trails.

## Acceptance criteria

- [ ] Each test above is ported under its Rails name, or recorded as not ported with its reason.
- [ ] `vendor/rails/bump-ledger/rails.tests.json` holds no row for these tests.
